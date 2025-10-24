import type {ReactNode} from "react";
import {Navigate, Outlet} from "react-router";

interface Props {
  isAllowed: boolean;
  redirectTo?: string;
  children?: ReactNode;
}

const ProtectedRoute = ({isAllowed, redirectTo = "/auth", children}: Props) => {
  if (!isAllowed) {
    return <Navigate to={redirectTo} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
