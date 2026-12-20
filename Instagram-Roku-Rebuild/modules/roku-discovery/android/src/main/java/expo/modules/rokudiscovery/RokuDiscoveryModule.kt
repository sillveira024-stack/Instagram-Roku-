package expo.modules.rokudiscovery
import android.net.wifi.WifiManager
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.net.DatagramPacket
import java.net.DatagramSocket
import java.net.InetAddress
import java.net.HttpURLConnection
import java.net.URL

class RokuDiscoveryModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("RokuDiscovery")
    AsyncFunction("discover") {
      val ctx = appContext.reactContext ?: throw Exception("Contexto Android indisponível")
      val wifi = ctx.applicationContext.getSystemService(android.content.Context.WIFI_SERVICE) as WifiManager
      val lock = wifi.createMulticastLock("instagram-roku-discovery")
      val found = linkedMapOf<String, Map<String, String>>()
      lock.acquire()
      try {
        val message = ("M-SEARCH * HTTP/1.1\r\nHOST: 239.255.255.250:1900\r\nMAN: \"ssdp:discover\"\r\nMX: 2\r\nST: roku:ecp\r\n\r\n").toByteArray()
        DatagramSocket().use { socket ->
          socket.broadcast = true
          socket.soTimeout = 700
          val packet = DatagramPacket(message, message.size, InetAddress.getByName("239.255.255.250"), 1900)
          repeat(5) {
            socket.send(packet)
            val until = System.currentTimeMillis() + 650
            while (System.currentTimeMillis() < until) {
              try {
                val buf = ByteArray(4096)
                val response = DatagramPacket(buf, buf.size)
                socket.receive(response)
                val body = String(response.data, 0, response.length)
                if (body.contains("roku:ecp", true)) {
                  val ip = response.address.hostAddress ?: continue
                  found[ip] = mapOf("name" to "Roku", "ip" to ip)
                }
              } catch (_: java.net.SocketTimeoutException) { break }
            }
          }
        }
        found.map { (ip, _) ->
          var name = "Roku"
          var model = ""
          try {
            val c = URL("http://$ip:8060/query/device-info").openConnection() as HttpURLConnection
            c.connectTimeout = 1200
            c.readTimeout = 1200
            val xml = c.inputStream.bufferedReader().readText()
            c.disconnect()
            Regex("<friendly-device-name>(.*?)</friendly-device-name>").find(xml)?.groupValues?.get(1)?.let { name = it }
            Regex("<model-name>(.*?)</model-name>").find(xml)?.groupValues?.get(1)?.let { model = it }
          } catch (_: Exception) {}
          mapOf("name" to name, "ip" to ip, "model" to model)
        }
      } finally {
        if (lock.isHeld) lock.release()
      }
    }
  }
}