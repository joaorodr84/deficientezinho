import { PROJECTS } from './projects.data';

describe('PROJECTS', () => {
  // DEF-82: Sem Travões is hosted on its own at jogar.deficientezinho.pt, and
  // its address is built from one shared base, so this pins the result.
  it('links Sem Travões to its own hosted game, not a copy inside this site', () => {
    const game = PROJECTS.find((p) => p.slug === 'sem-travoes');
    expect(game?.website).toBe('https://jogar.deficientezinho.pt/sem-travoes/');
    expect(game?.status).toBe('live');
  });

  it('links FlipStack to its new address, not the old GitHub Pages one', () => {
    const game = PROJECTS.find((p) => p.slug === 'flipstack');
    expect(game?.website).toBe('https://jogar.deficientezinho.pt/flipstack/');
  });

  it('gives every project a unique slug', () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
