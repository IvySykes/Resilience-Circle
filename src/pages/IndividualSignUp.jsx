<<<<<<< HEAD
import {React, useEffect} from 'react'
import Button from '../components/Button'
import Step3 from '../components/Step3'
import Step2 from '../components/Step2'
import Step1 from '../components/Step1'
import IndiStep1 from '../components/IndiStep1'
import AvatarSelection from '../components/AvatarSelection'
import SelectGoal from '../components/SelectGoal'
import {Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
const IndividualSignUp = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/') {
      navigate('/');
    }
  }, []);
  return (
      <div>
        <Routes>
          <Route path = "/" element = {<div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height : '100vh', gap: 24}}>
                <div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 40}}>
                    <Step1 />
                    <IndiStep1 />
                </div>
                <Button path = "/Step-2"/>
            </div>} />
          <Route path = "/Step-2" element = {<div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height : '100vh', gap: 24}}>
                <div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 40}}>
                    <Step2 />
                    <AvatarSelection />
                </div>
                <Button path = "/Step-3"/>
            </div>} />
            <Route path = "/Step-3" element = {<div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height : '100vh', gap: 24}}>
                <div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 40}}>
                    <Step3 />
                    <SelectGoal />
                </div>
                <Button path = "/Homepage"/>
            </div>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
  )
}

export default IndividualSignUp
=======
import {React, useEffect} from 'react'
import Button from '../components/Button'
import Step3 from '../components/Step3'
import Step2 from '../components/Step2'
import Step1 from '../components/Step1'
import IndiStep1 from '../components/IndiStep1'
import AvatarSelection from '../components/AvatarSelection'
import SelectGoal from '../components/SelectGoal'
import {Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
const IndividualSignUp = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/') {
      navigate('/');
    }
  }, []);
  return (
      <div>
        <Routes>
          <Route path = "/" element = {<div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height : '100vh', gap: 24}}>
                <div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 40}}>
                    <Step1 />
                    <IndiStep1 />
                </div>
            </div>} />
          <Route path = "/Step-2" element = {<div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height : '100vh', gap: 24}}>
                <div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 40}}>
                    <Step2 />
                    <AvatarSelection />
                </div>
                <Button path = "/Step-3"/>
            </div>} />
            <Route path = "/Step-3" element = {<div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height : '100vh', gap: 24}}>
                <div style = {{display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 40}}>
                    <Step3 />
                    <SelectGoal />
                </div>
                <Button path = "/Homepage"/>
            </div>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
  )
}

export default IndividualSignUp
>>>>>>> fb2bce1 (Initial commit)
