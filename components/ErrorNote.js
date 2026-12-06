export default function ErrorNote({ msg }) {
  return (
    <p className="card err" role="alert" style={{ margin: '16px 0' }}>
      Could not load data right now. {process.env.NODE_ENV !== 'production' && msg}
    </p>
  );
}
