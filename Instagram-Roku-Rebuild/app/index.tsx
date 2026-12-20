import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { discoverRoku } from '../src/roku';
import { startInstagramLogin } from '../src/instagram';
type Device = { name: string; ip: string; model?: string };
export default function Home() {
  const [busy, setBusy] = useState(false), [devices, setDevices] = useState<Device[]>([]), [account, setAccount] = useState(false);
  async function find() { setBusy(true); try { const found = await discoverRoku(); setDevices(found); if (!found.length) Alert.alert('Nenhuma Roku encontrada', 'Confira se o celular e a TV estão na mesma rede Wi-Fi e se a Roku está ligada.'); } catch (e: any) { Alert.alert('Falha na busca', e?.message || 'Não foi possível procurar a Roku.'); } finally { setBusy(false); } }
  async function login() { try { const result = await startInstagramLogin(); if (result) setAccount(true); } catch (e: any) { Alert.alert('Login não concluído', String(e)); } }
  return <ScrollView contentContainerStyle={s.page}>
    <View style={s.logo}><Text style={s.logoText}>◎</Text></View>
    <Text style={s.brand}>Instagram <Text style={{ color: '#f5a04d' }}>Roku</Text></Text>
    <Text style={s.sub}>Sua conta na televisão, com conexão pela mesma rede Wi-Fi.</Text>
    <View style={s.card}><Text style={s.kicker}>PASSO 1</Text><Text style={s.heading}>Conecte sua conta</Text><Text style={s.body}>Entre pela autenticação oficial do Instagram. A senha é digitada somente no site do Instagram.</Text><Pressable style={s.primary} onPress={login}><Text style={s.primaryText}>{account ? 'CONTA AUTENTICADA' : 'ENTRAR COM INSTAGRAM'}</Text></Pressable></View>
    <View style={s.card}><Text style={s.kicker}>PASSO 2</Text><Text style={s.heading}>Encontre sua Roku</Text><Text style={s.body}>O aplicativo procura automaticamente TVs Roku na mesma rede Wi-Fi.</Text><Pressable style={s.secondary} onPress={find} disabled={busy}>{busy ? <ActivityIndicator color="#fff" /> : <Text style={s.secondaryText}>PROCURAR TV AUTOMATICAMENTE</Text>}</Pressable>{devices.map(d => <View key={d.ip} style={s.device}><Text style={s.deviceName}>{d.name || 'Roku'}</Text><Text style={s.body}>{d.ip} · {d.model || 'Dispositivo Roku'}</Text></View>)}</View>
    <Text style={s.note}>A descoberta identifica a Roku na rede. Para transferir e exibir a sessão na TV, o aplicativo Social Hub instalado nela também precisa oferecer o protocolo de pareamento correspondente.</Text>
  </ScrollView>;
}
const s = StyleSheet.create({
  page: { padding: 22, paddingTop: 54, paddingBottom: 48, backgroundColor: '#090713', flexGrow: 1 },
  logo: { width: 76, height: 76, borderRadius: 25, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', backgroundColor: '#d12a91', borderWidth: 2, borderColor: '#ffb04e' },
  logoText: { fontSize: 54, color: '#fff', lineHeight: 64 }, brand: { fontSize: 30, fontWeight: '800', color: '#fff', textAlign: 'center', marginTop: 16 },
  sub: { fontSize: 14, color: '#bcb5ca', textAlign: 'center', lineHeight: 21, marginTop: 8, marginBottom: 24 },
  card: { backgroundColor: '#171326', borderColor: '#ffffff18', borderWidth: 1, borderRadius: 22, padding: 19, marginBottom: 16 },
  kicker: { fontSize: 11, letterSpacing: 2, color: '#ff9d58', fontWeight: '800' }, heading: { fontSize: 21, color: '#fff', fontWeight: '800', marginTop: 8 },
  body: { fontSize: 14, color: '#c7c0d2', lineHeight: 21, marginTop: 8 },
  primary: { marginTop: 17, backgroundColor: '#d52c8c', padding: 16, borderRadius: 15, alignItems: 'center' },
  primaryText: { color: '#fff', fontSize: 13, fontWeight: '900', letterSpacing: 1 },
  secondary: { marginTop: 17, backgroundColor: '#28203b', borderColor: '#8b5cff', borderWidth: 1, padding: 16, borderRadius: 15, alignItems: 'center' },
  secondaryText: { color: '#fff', fontSize: 13, fontWeight: '900', letterSpacing: .5 },
  device: { padding: 14, marginTop: 12, backgroundColor: '#241d35', borderRadius: 13 }, deviceName: { color: '#fff', fontSize: 16, fontWeight: '700' },
  note: { color: '#938ba2', fontSize: 12, lineHeight: 18, textAlign: 'center', paddingHorizontal: 8, marginTop: 6 }
});