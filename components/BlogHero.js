export default function BlogHero({ photos, crumb, words, sub }) {
  return (
    <section className="gl-hero">
      <div className="gl-strip" aria-hidden>
        {[0, 1, 2].map((c) => (
          <div key={c} className={'gl-col c' + c}>{[...photos, ...photos].slice(c * 3, c * 3 + 8).map((g, k) => <img key={k} src={g.src} alt="" className="img" />)}</div>
        ))}
      </div>
      <div className="gl-hcopy">
        <p className="gl-crumb"><a href="/">Home</a> <span>/</span> {crumb}</p>
        <h1 className={'serif' + (words.length > 2 ? ' bl-long' : '')}>
          {words.map((w, i) => <span className={'gl-w' + (i === words.length - 1 ? ' gold' : '')} key={i}><span style={{ animationDelay: i * 120 + 'ms' }}>{w}</span>{' '}</span>)}
        </h1>
        <p className="gl-sub">{sub}</p>
      </div>
    </section>
  );
}
