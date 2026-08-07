# Créditos de imagem

Todas as fotografias em `assets/img/` são da [Pexels](https://www.pexels.com), sob a
[licença Pexels](https://www.pexels.com/license/) — uso comercial permitido, sem
atribuição obrigatória. Ficam aqui registadas as origens, para se poderem substituir
por fotografia própria quando existir.

## Herói — o vídeo de fundo

| Ficheiro | Origem |
|---|---|
| `assets/video/mar-1440.*`, `mar-960.*` | [pexels.com/video/36617054](https://www.pexels.com/video/drone-view-of-rocky-coastal-formation-36617054/) |
| `assets/img/hero-poster.*`, `og-cover.jpg` | fotograma do mesmo vídeo |

Órbita lenta de drone à volta de um ilhéu rochoso. O original tem 28 s a
1920×1080; o que está publicado é um ciclo de 12 s recortado a partir dos 5 s,
com **a cauda fundida sobre a cabeça** para o fim casar com o princípio — num
movimento lento, um corte seco nota-se logo.

Como foi processado, se for preciso repetir com outro plano:

```bash
# 1. ciclo contínuo: L=12s de ciclo, X=1.5s de fusão, cortado a partir de 5s
ffmpeg -ss 5 -t 13.5 -i fonte.mp4 -filter_complex "
[0:v]trim=0:1.5,setpts=PTS-STARTPTS[cabeca];
[0:v]trim=1.5:12,setpts=PTS-STARTPTS[meio];
[0:v]trim=12:13.5,setpts=PTS-STARTPTS[cauda];
[cauda][cabeca]blend=all_expr='A*(1-(T/1.5))+B*(T/1.5)'[inicio];
[inicio][meio]concat=n=2:v=1,format=yuv420p[saida]" -map "[saida]" -an -c:v libx264 -crf 16 ciclo.mp4

# 2. entrega. O hqdn3d é o que faz a diferença: a água é o pior caso possível
#    para compressão, e o desruído tira a granulação que devora bitrate sem
#    acrescentar nada visível. Sem ele, 1080p ficava em 8 MB.
ffmpeg -i ciclo.mp4 -an -r 24 -vf "scale=1440:810,hqdn3d=4:3:6:4.5" \
  -c:v libvpx-vp9 -crf 48 -b:v 0 -row-mt 1 -deadline good -cpu-used 3 mar-1440.webm
ffmpeg -i ciclo.mp4 -an -r 24 -vf "scale=1440:810,hqdn3d=4:3:6:4.5" \
  -c:v libx264 -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart mar-1440.mp4
# e o mesmo a 960x540 (crf 50 / 31) para ecrãs pequenos
```

`-movflags +faststart` não é opcional: sem ele o MP4 só começa a tocar depois
de descarregado por inteiro.

## Resto da página

| Ficheiro | Origem | Uso |
|---|---|---|
| `planeamento-*.jpg` | [pexels.com/photo/12699622](https://www.pexels.com/photo/12699622/) | Cartão «Planeamento» |
| `brokering-*.jpg` | [pexels.com/photo/25724429](https://www.pexels.com/photo/25724429/) | Cartão «Brokering» |
| `acesso-*.jpg` | [pexels.com/photo/8856555](https://www.pexels.com/photo/8856555/) | Cartão «Acesso» |
| `conves-*.jpg` | [pexels.com/photo/6752166](https://www.pexels.com/photo/6752166/) | Secção «Excerto» |
| `contacto-crepusculo-*.jpg` | [pexels.com/photo/11944363](https://www.pexels.com/photo/11944363/) | Fundo do contacto |

## Ao substituir uma imagem

Duas coisas que se aprenderam a partir de erros reais nesta página:

1. **Os três cartões de «o que fazemos» têm de formar conjunto.** Numa versão
   anterior eram duas imagens douradas e uma azul, e liam-se como um saco de fotos
   avulsas. Hoje são as três de tonalidade baixa e escura sobre o fundo calcário.
2. **A tipografia do herói não pode depender do que a fotografia calha ter por
   baixo.** O título é branco por causa disso: quando era verdete, caía sobre o casco
   branco do iate e o contraste descia para cerca de 1,5:1. Há um véu radial no
   `.hero__stage::after` a garantir a cama escura — se mudar uma imagem do herói,
   confirme o título nas quatro.

**Substituir por fotografia própria** continua a ser a recomendação. Fotografia de
banco de imagens é reconhecível, e um posicionamento de luxo perde força quando a
mesma imagem aparece noutro sítio qualquer.

## Tipos de letra

Instrument Serif, Archivo e IBM Plex Mono — todos SIL Open Font License, servidos
pelo Google Fonts.
