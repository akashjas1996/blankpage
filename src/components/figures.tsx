export function DiscoverFigure({ label = "FIG. 01" }: { label?: string }) {
  return (
    <div className="figure">
      <div className="ui">
        <p className="ui-kicker">{label}</p>
      </div>
    </div>
  );
}

export function ChallengeFigure({ label = "FIG. 02" }: { label?: string }) {
  return (
    <div className="figure">
      <div className="ui">
        <p className="ui-kicker">{label}</p>
      </div>
    </div>
  );
}
