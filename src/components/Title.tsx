type Props = {
  as?: "h1" | "h2" | "h3";
  titolo: string;
  corsivo?: string;
  className?: string;
  accent?: "mattone" | "pino" | "paglia" | "pesca";
  id?: string;
};

/** Titolo in Cormorant con la seconda parte in corsivo colorato. */
export function Title({ as: Tag = "h2", titolo, corsivo, className = "", accent = "pino", id }: Props) {
  return (
    <Tag id={id} className={`d ${className}`}>
      {titolo}
      {corsivo ? (
        <>
          {" "}
          <em className={`accent-${accent}`}>{corsivo}</em>
        </>
      ) : null}
    </Tag>
  );
}
