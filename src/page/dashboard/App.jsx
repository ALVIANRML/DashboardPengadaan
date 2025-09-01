import { useState, useContext } from "react";
import "../../assets/css/date.css";
import "../../App.css";
import Routes from "../../page/routes/Routes";
import { Layout, theme, DatePicker, Menu, Dropdown, Row, Col } from "antd";
import SideBar from "../../component/Sider";
import { UserOutlined, LogoutOutlined } from "@ant-design/icons";
import { AppContext } from "../../context/AppContext";
import dayjs from "dayjs";
import Swal from "sweetalert2";

import FabMenu from "../../component/fab/FabMenu";

const { RangePicker } = DatePicker;
const { Header, Content } = Layout;

const App = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { userLoged, handleDateRange } = useContext(AppContext);
  const [isLoadingUser, setIsLoadingUser] = useState(true);

  const menu = (
    <Menu>
      <Menu.Item
        key="logout"
        icon={<LogoutOutlined />}
        onClick={() => {
          Swal.fire({
            title: "Yakin ingin logout?",
            text: "Anda akan keluar dari sesi saat ini.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yakin",
            cancelButtonText: "Batal",
          }).then((result) => {
            if (result.isConfirmed) {
              localStorage.removeItem("userId");
              localStorage.removeItem("tokenUser");

              Swal.fire({
                title: "Berhasil Logout",
                text: "Anda telah berhasil logout.",
                icon: "success",
                confirmButtonText: "OK",
              }).then(() => {
                window.location.reload();
              });
            }
          });
        }}
      >
        Logout
      </Menu.Item>
    </Menu>
  );
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <SideBar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        style={{ transition: "width 0.3s ease" }}
      />
      <Layout>
        <Header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 1000,
            height: "auto",
            padding: "25px 20px",
            paddingBottom: "50px",
            backgroundColor: "white",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)", // <-- Tambahkan ini
          }}
        >
          <Row
            gutter={[16, 16]}
            align="middle"
            justify="space-between"
            style={{ width: "100%" }}
          >
            <Col xs={20} sm={20} md={16} lg={18} xl={12} xxl={15}>
              <div
                className="date-filter"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  flexWrap: "wrap",
                }}
              >
                <RangePicker
                  defaultValue={[dayjs(), dayjs()]}
                  format="DD-MM-YYYY"
                  placeholder={["Start Date", "End Date"]}
                  onChange={handleDateRange}
                  style={{
                    width: "auto",
                    color: "black",
                  }}
                />
              </div>
            </Col>

            <Col xs={4} sm={4} md={8} lg={6} xl={12} xxl={9}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  width: "100%",
                }}
              >
                <Dropdown
                  overlay={menu}
                  placement="bottomCenter"
                  trigger={["click"]}
                >
                  <button className="profile">
                    <UserOutlined />
                    <p
                      className="username"
                      style={{
                        fontSize: "clamp(12px, 2.5vw, 18px)",
                        margin: 0,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {userLoged?.FULL_NAME || "Admin"}
                    </p>
                  </button>
                </Dropdown>
              </div>
            </Col>
          </Row>
        </Header>

        <Content
          style={{
            position: "relative",
            backgroundColor: "white",
          }}
        >
          <div
            style={{
              marginLeft: collapsed ? 80 : 220,
              transition: "margin-left 0.3s ease",
              padding: 30,
              minHeight: 800,
              backgroundColor: "white",
              width: collapsed ? "calc(100vw - 110px)" : "calc(100vw - 250px)",
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            <Routes />
          </div>
          <div
            style={{
              position: "fixed",
              bottom: 20,
              right: 20,
              zIndex: 10000,
            }}
          >
            {userLoged?.DEPT_CODE === "2PTI" && <FabMenu />}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};
export default App;
