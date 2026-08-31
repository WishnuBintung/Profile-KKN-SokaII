import SectionHero from '../components/SectionHero';
import SectionLogo from '../components/SectionLogo';
import SectionAnggota from '../components/SectionAnggota';

export default function Home() {
  return (
    <main className="w-full">
      <SectionHero />
      <SectionLogo />
      <SectionAnggota />
    </main>
  );
}