titulo: OAuth 2.0 sem entregar a senha
trilha: synthwave_sun-in-your-eyes.mp3
tempo: 1.34
tempoFinal: 1.15
duracaoMax: 75
destaques: senha, chave, token, PKCE
pronuncia:

1. Nunca entregue sua senha pra um aplicativo. Nem pro aplicativo bonzinho.
2. Senha é chave mestra: abre e-mail, fotos, a conta toda. E não dá pra emprestar só um pedaço.
3. Carro de luxo tem chave de manobrista: liga o motor, mas não abre o porta-malas. O OAuth é essa chave, pra contas.
4. São quatro personagens: você, o aplicativo, o porteiro que confere a senha e o cofre com os seus dados.
5. Passo um: o app te manda pro site do Google. Você digita a senha lá. O app nem vê.
6. Passo dois: o porteiro pergunta se o app pode só ler sua agenda. Você autoriza, ou nega.
7. Passo três: volta um código de uso único. O app troca esse código por um token.
8. E se um ladrão roubar o código? Entra o PKCE: o app guarda um segredo, e só quem tem o segredo faz a troca.
9. Passo quatro: com o token, o app busca só o que você liberou. E no Google, ele vence em cerca de uma hora.
10. Vai programar? Confira o state, peça o mínimo e guarde o token no servidor. Nunca solto no navegador.
11. Resumindo: a senha fica com você, o app ganha uma chave que dá pra cancelar. Quantos apps ainda têm a sua?
12. Meu nome é Well Machado e, se você gosta de evoluir e aprender, me segue porque todo dia tem algo novo por aqui.

## Ganchos (motores diferentes)
- A (recomendado, 9/10) afirmação que contraria o hábito: tela "senha digitada no app" com X; fala 1; título "nunca entregue sua senha".
- B (7/10) paradoxo: "Um app lê sua agenda sem nunca saber sua senha."
- C (6/10) analogia: "Sua senha é a chave da casa inteira, e você anda emprestando."

## Fontes
- RFC 6749 (IETF, 2012): quatro papéis e fluxo de código de autorização. https://www.rfc-editor.org/rfc/rfc6749
- RFC 7636 (IETF, 2015): PKCE. https://www.rfc-editor.org/rfc/rfc7636
- RFC 9700 (IETF, jan/2025): PKCE, state, endereço de retorno exato, implicit grant desaconselhado. https://www.rfc-editor.org/rfc/rfc9700
- Google Identity (pt-BR): troca do código por token, expires_in (~1 h). https://developers.google.com/identity/protocols/oauth2/web-server?hl=pt-br
- Auth0 (pt): OAuth autoriza sem compartilhar credenciais. https://auth0.com/pt/intro-to-iam/what-is-oauth-2
- Login com Google = OpenID Connect, camada de identidade sobre o OAuth 2.0 (Google Identity).
