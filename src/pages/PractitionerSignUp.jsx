<<<<<<< HEAD
import {Navigate, useRoutes} from 'react-router-dom';
import Button from '../components/Button';
import PractiStep1 from '../components/PractiStep1';
import Step11 from '../components/Step11';
import Step22 from '../components/Step22';
import PractiProfile from '../components/PractiProfile';

const PractitionerSignUp = () => {
  const routes = useRoutes([
    {
      path: "/",
      element: (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 40 }}>
            <Step11 />
            <PractiStep1 />
          </div>
          <Button path="Step-2" />
        </div>
      ),
    },
    {
      path: "Step-2",
      element: (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 40 }}>
            <Step22 />
            <PractiProfile />
          </div>
          <Button path="/Homepage" />
        </div>
      ),
    },
    { path: "*", element: <Navigate to="/" /> },
  ]);

  return <>{routes}</>;
};

export default PractitionerSignUp;
=======
import {Navigate, useRoutes} from 'react-router-dom';
import Button from '../components/Button';
import PractiStep1 from '../components/PractiStep1';
import Step11 from '../components/Step11';
import Step22 from '../components/Step22';
import PractiProfile from '../components/PractiProfile';

const PractitionerSignUp = () => {
  const routes = useRoutes([
    {
      path: "/",
      element: (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 40 }}>
            <Step11 />
            <PractiStep1 />
          </div>
          <Button path="Step-2" />
        </div>
      ),
    },
    {
      path: "Step-2",
      element: (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', gap: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 40 }}>
            <Step22 />
            <PractiProfile />
          </div>
          <Button path="/Homepage" />
        </div>
      ),
    },
    { path: "*", element: <Navigate to="/" /> },
  ]);

  return <>{routes}</>;
};

export default PractitionerSignUp;
>>>>>>> fb2bce1 (Initial commit)
