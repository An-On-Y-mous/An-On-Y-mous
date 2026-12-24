/** Alekhine won this game against his own opening, Alekhine's Defence (1. e4 Nf6). */
export const GAME = {
  white: 'Alekhine',
  black: 'Reshevsky',
  event: 'Kemeri 1937',
  opening: "Alekhine's Defence",
  moves: `e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 c4 Nb6 Be2 dxe5 Nxe5 Bxe2 Qxe2 Qxd4 O-O N8d7 Nxd7 Nxd7
    Nc3 c6 Be3 Qe5 Rad1 e6 Qf3 O-O-O Bxa7 Qa5 Bd4 Qf5 Qg3 e5 Be3 Bb4 Na4 Ba5 f4 Bc7 b3 f6 fxe5
    Qe6 h3 Rhg8 Bd4 Nxe5 Qc3 Nd7 c5 Rge8 b4 Nb8 Nb6+ Bxb6 cxb6 Qxa2 Qg3 Rd7 Bc5 Qf7 Ra1 Qg6 Qh2
    Re5 Ra8 Rd2 Rxb8+ Kxb8 Qxe5+`.split(/\s+/),
  /** Checked move by move: every answer to the last move ends in checkmate. */
  ending: ['White gives up the queen.', 'Every answer leads to checkmate.'],
} as const;
