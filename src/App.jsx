import ElectionIntro from './components/ElectionIntro';
import CandidateIntro from './components/CandidateIntro';
import CandidatePromise from './components/CandidatePromise';
import Priorities from './components/Priorities';
import CampaignClosing from './components/CampaignClosing';

export default function App() {
  return (
    <main>
      <ElectionIntro />
      <CandidateIntro />
      <CandidatePromise />
      <Priorities />
      <CampaignClosing />
    </main>
  );
}
