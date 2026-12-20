import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
// Instagram OAuth precisa de um App ID e redirect URI registrados pelo proprietário do app.
// Nunca solicite nem armazene a senha do Instagram dentro deste aplicativo.
export async function startInstagramLogin(): Promise<boolean> {
  const appId = 'CONFIGURE_INSTAGRAM_APP_ID';
  const redirectUri = Linking.createURL('oauth');
  if (appId.startsWith('CONFIGURE_')) throw new Error('Falta configurar o Instagram App ID e o redirect URI no painel Meta.');
  const url = 'https://www.instagram.com/oauth/authorize?enable_fb_login=0&force_authentication=1&client_id=' + encodeURIComponent(appId) + '&redirect_uri=' + encodeURIComponent(redirectUri) + '&response_type=code&scope=instagram_business_basic';
  const result = await WebBrowser.openAuthSessionAsync(url, redirectUri);
  return result.type === 'success' && !!result.url;
}