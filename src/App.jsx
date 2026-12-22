import { SiteHeader } from './components/Header/SiteHeader';
import { PentestCustomerSegments } from './components/PentestCustomerSegments/PentestCustomerSegments';
import { PentestProcess } from './components/PentestProcess/PentestProcess';

function App() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <PentestCustomerSegments />
        <PentestProcess />
      </main>
    </div>
  );
}

export default App;
