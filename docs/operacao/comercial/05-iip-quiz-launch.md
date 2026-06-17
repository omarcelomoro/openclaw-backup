# IIP Quiz Launch

## Objetivo
Publicar o quiz IIP no site da Leevre e usar o resultado como peça de aquisição para redes sociais.

## Rota pública
- Quiz: `/iip`
- Guia de deploy: `/iip/guia`

## Configuração externa
As seguintes variáveis precisam existir no ambiente do site para o quiz enviar emails e montar o botão de WhatsApp:
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_IIP_WPP_NUMBER`

## Checklist rápido
1. configurar EmailJS
2. subir as variáveis de ambiente
3. testar o quiz no celular
4. testar o compartilhamento
5. validar o envio de email
6. divulgar o link nas redes
