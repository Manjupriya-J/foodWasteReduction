// services/roleRedirect.js
export function getDashboardPath(role) {
  switch (role) {
    case "donor":
      return "/dashboard/donor";
    case "ngo":
      return "/dashboard/ngo";
    case "volunteer":
      return "/dashboard/volunteer";
    default:
      return "/dashboard";
  }
}
