# Instagram for Roku — reconstrução inicial

Este projeto foi reconstruído a partir do APK enviado. O APK contém um bundle Hermes compilado, não o projeto-fonte original completo; por isso a interface e os módulos foram reimplementados, não recuperados como código original.

## O que está implementado nesta base
- Interface Android React Native / Expo refeita.
- Abertura do fluxo de autenticação OAuth do Instagram em sessão de navegador.
- Módulo Android RokuDiscovery com busca SSDP `roku:ecp` e consulta de nome/modelo via ECP.
- Perfil EAS `preview` configurado para APK instalável.

## O que ainda precisa ser configurado/testado
1. Registrar um aplicativo Meta compatível com o produto e preencher Instagram App ID / redirect URI. A autenticação oficial depende da configuração e aprovação/permissões da Meta.
2. O login OAuth deve ser concluído em backend seguro para trocar o `code` por token; não inserir App Secret no APK.
3. O módulo Roku faz descoberta e identificação na rede local. **Ele não transfere uma sessão do Instagram nem faz o Social Hub exibir conteúdo sozinho.** O app Roku Social Hub precisa ter seu próprio receptor de pareamento e integração autorizada. O APK Android sozinho não contém o código desse app Roku.
4. Integrar o módulo local Expo e testar a descoberta em uma Roku real, na mesma rede Wi-Fi.
5. Criar/vincular o projeto EAS e compilar com `eas build --platform android --profile preview`.

## Segurança
Nunca peça a senha do Instagram dentro do app. O usuário autentica no domínio oficial do Instagram. Tokens e segredos devem ficar no backend; nunca no APK.