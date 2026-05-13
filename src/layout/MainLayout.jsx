import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
 

const MainLayout = () => {
  return (
    <div style={styles.layout}>

      <Sidebar />

      <div style={styles.main}>

        <div style={styles.content}>
          <Outlet />
        </div>

        <Footer />

      </div>

    </div>
  );
};

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    background: "#111",
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  content: {
    flex: 1,
    padding: "20px",
  },
};

export default MainLayout;