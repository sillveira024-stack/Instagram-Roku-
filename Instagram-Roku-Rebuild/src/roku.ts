import { NativeModules, Platform } from 'react-native';
export type RokuDevice = { name: string; ip: string; model?: string };
export async function discoverRoku(): Promise<RokuDevice[]> {
  if (Platform.OS !== 'android') throw new Error('A descoberta Roku foi implementada para Android.');
  const mod = NativeModules.RokuDiscovery;
  if (!mod?.discover) throw new Error('Módulo nativo RokuDiscovery ausente. Gere o app com o módulo Android incluído.');
  return await mod.discover();
}