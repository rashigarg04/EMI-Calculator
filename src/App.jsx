import Header from './components/Header';
import Calculator from './components/Calculator';

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Calculator />
      </main>
      <footer className="footer">Estimates are indicative and do not constitute a loan offer.</footer>
    </>
  );
}
