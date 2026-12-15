import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import RightSidebar from "./RightSidebar";
import "../../styles/dashboardRedesign.css";
import "../../styles/socialUpgrade.css";
export default function SocialLayout({children}){return <div className="wv-dashboard"><Sidebar/><div className="wv-main-layout"><Topbar/><div className="wv-dashboard-content"><main className="wv-feed social-upgrade">{children}</main><RightSidebar/></div></div></div>}
