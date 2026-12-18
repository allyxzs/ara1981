# ara1981 · Salt and Seasoning Lab

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Tipos de sal, momento de temperar e a pitada final, medidos.**

## O que faz

Transforma prato, peso, tipo de sal e momento em um plano de tempero: gramas e colheres de sal (as densidades variam muito entre sal fino, kosher e em flocos), como dividir entre tempero inicial e pitada final, e quantas pitadas isso dá — com alertas para flocos desperdiçados ou momento arriscado.

## Demo (determinística, offline)

```bash
./bin/ara1981 demo
./bin/ara1981 salt exemplo/salt.json
```

```json
{
  "dish": "pasta_water",
  "salt_type": "fine_table",
  "pct_used": 1,
  "salt_g": 40,
  "teaspoons": 6.7,
  "tablespoons": 2.22,
  "early_g": 32,
  "finishing_g": 8,
  "pinches": 100,
  "warnings": []
}
```

![Print da interface](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1981 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1981 serve        # http://127.0.0.1:19810
./bin/ara1981 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1981","porta":19810}` |
| `GET /api/demo` | resultado determinístico da demo |
| `POST /api/salt` | cálculo principal, corpo JSON como `exemplo/salt.json` |

Todos os endpoints são JSON local; nada sai da sua máquina.

## Testes

```bash
make check
```

Os testes cobrem os cálculos do núcleo, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local-first: escuta só em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

Ajuda culinária de tempero apenas — sem conselho de saúde: não diz quanto sódio alguém deve comer. As porcentagens são pontos de partida de cozinha; prove ao longo do caminho e siga orientação médica profissional para questões de dieta.

## Licença

MIT © 2026 allyxzs
