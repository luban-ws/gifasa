import { Routes as RouterRoutes, Route, Navigate } from 'react-router-dom';
import routes from './constants/routes';
import HomePage from './containers/Home';

export default () => {
  console.log('Routes component rendering...', { homePath: routes.HOME });
  return (
    <RouterRoutes>
      <Route path={routes.HOME} element={<HomePage />} />
      <Route path="*" element={<Navigate to={routes.HOME} replace />} />
    </RouterRoutes>
  );
};
