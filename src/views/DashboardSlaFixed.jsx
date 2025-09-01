import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { Card, Col, Row, Select, Table } from "antd";
import "../assets/css/dashboardSlaFixed.css";
import axios from "axios";
import config from "../API/config";
import CountUp from "react-countup";
import dayjs from "dayjs";

const { Option } = Select;

const formatNominal = (value) => {
  if (value >= 1_000_000_000_000) {
    return { val: value / 1_000_000_000_000, unit: "Triliun" };
  } else if (value >= 1_000_000_000) {
    return { val: value / 1_000_000_000, unit: "Miliar" };
  } else if (value >= 1_000_000) {
    return { val: value / 1_000_000, unit: "Juta" };
  } else if (value >= 1_000) {
    return { val: value / 1_000, unit: "Ribu" };
  } else {
    return { val: value, unit: "" };
  }
};

const formatDuration = (days) => {
  if (!days || days === 0) return "0 Hari";
  return `${Math.round(days)} Hari`;
};

export default function DashboardSlaFixed() {
  const { tanggal_start, tanggal_end } = useContext(AppContext);
  const [tokenUser, setTokenUser] = useState(() =>
    localStorage.getItem("tokenUser")
  );

  // Dropdown states
  const [selectedBidang, setSelectedBidang] = useState("");
  const [selectedWilayah, setSelectedWilayah] = useState("");
  const [selectedVendor, setSelectedVendor] = useState("");

  // Data states
  const [dataKategori, setDataKategori] = useState(null);
  const [dataSLA, setDataSLA] = useState(null);
  const [loading, setLoading] = useState(false);
  const [slaCard, setSlaCard] = useState(null);

  console.log("a", dataSLA);

  // Get Data List Kategori
  useEffect(() => {
    let mounted = true;
    const getData = async () => {
      try {
        const response = await axios.get(
          `${config.BASE_URL}/dashboard/list_wilayah_vendor_bidang`
        );
        if (mounted) {
          const data = response.data.data;

          // Ubah setiap kata pada bidang menjadi kapital di huruf pertama
          const formattedData = {
            ...data,
            bidang: data.bidang.map((item) =>
              item
                .toLowerCase()
                .split(" ")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")
            ),
          };

          setDataKategori(formattedData);
        }
      } catch (error) {
        if (mounted) {
          console.error("Error Get Data List: ", error);
        }
      }
    };
    getData();
    return () => {
      mounted = false;
    };
  }, [tokenUser]);

  useEffect(() => {
    let mounting = true;
    const getDataSLA = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${config.BASE_URL}/dashboard/pengadaan_data`,
          {
            params: {
              tanggal_start: tanggal_start,
              tanggal_end: tanggal_end,
              vendor_pemenang: selectedVendor,
              wilayah: selectedWilayah,
              bidang: selectedBidang,
            },
          }
        );
        if (mounting) {
          const data = response.data.data;
          setDataSLA(data);
        }
      } catch (error) {
        if (mounting) {
          console.error("Error Catching Data SLA : ", error);
        }
      } finally {
        setLoading(false);
      }
    };
    getDataSLA();
    return () => {
      mounting = false;
    };
  }, [
    tokenUser,
    tanggal_start,
    tanggal_end,
    selectedBidang,
    selectedVendor,
    selectedWilayah,
  ]);

  useEffect(() => {
    let mounting = true;
    const getSlaCard = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${config.BASE_URL}/dashboard/sla_card`,
          {
            params: {
              tanggal_start: tanggal_start,
              tanggal_end: tanggal_end,
              vendor_pemenang: selectedVendor,
              wilayah: selectedWilayah,
              bidang: selectedBidang,
            },
          }
        );
        if (mounting) {
          const data = response.data.data;
          setSlaCard(data);
        }
      } catch (error) {
        if (mounting) {
          console.error("Error Catching Data SLA : ", error);
        }
      } finally {
        setLoading(false);
      }
    };
    getSlaCard();
    return () => {
      mounting = false;
    };
  }, [
    tokenUser,
    tanggal_start,
    tanggal_end,
    selectedBidang,
    selectedVendor,
    selectedWilayah,
  ]);

  // Table columns
  const columnsFixed = [
    {
      title: "Nomor PP",
      dataIndex: "nomor_pk",
      key: "nomor_pk",
      width: 120,
      render: (text) => (
        <div className="table-cell-content" title={text}>
          {text}
        </div>
      ),
    },
    {
      title: "TANGGAL APROVAL SPPBJ",
      dataIndex: "tanggal",
      key: "tanggal",
      width: 120,
      render: (text) => {
        const formatData = text ? dayjs(text).format("DD/MM/YYYY") : "-";
        return(
          <div className="table-cell-content" title={formatData}>
            {formatData}
          </div>
        );
      },
    },
    {
      title: "Nama Paket",
      dataIndex: "nama_paket",
      key: "nama_paket",
      width: 200,
      render: (text) => (
        <div className="table-cell-content text-transform" title={text}>
          {text}
        </div>
      ),
    },
    {
      title: "Sumber Dana",
      dataIndex: "sumber_dana",
      key: "sumber_dana",
      width: 150,
      render: (text) => (
        <div className="table-cell-content text-transform" title={text}>
          {text}
        </div>
      ),
    },
    {
      title: "Metode",
      dataIndex: "metode",
      key: "metode",
      width: 120,
      render: (text) => (
        <div className="table-cell-content method text-transform" title={text}>
          {text}
        </div>
      ),
    },
    {
      title: "Nilai",
      dataIndex: "nilai",
      key: "nilai",
      width: 150,
      render: (text) => (
        <div className="table-cell-content currency" title={text}>
          {text}
        </div>
      ),
    },
    {
      title: "Nama Vendor",
      dataIndex: "nama_vendor",
      key: "nama_vendor",
      width: 150,
      render: (text) => (
        <div
          className="table-cell-content vendor-name text-transform"
          title={text}
        >
          {text}
        </div>
      ),
    },
    {
      title: "Bidang",
      dataIndex: "bidang",
      key: "bidang",
      width: 120,
      render: (text) => (
        <div className="table-cell-content text-transform" title={text}>
          {text}
        </div>
      ),
    },
    {
      title: "Wilayah",
      dataIndex: "wilayah",
      key: "wilayah",
      width: 120,
      render: (text) => (
        <div className="table-cell-content text-transform" title={text}>
          {text}
        </div>
      ),
    },
  ];

  // Get table data
  const getTableData = () => {
    try {
      if (!dataSLA?.DATA_TABLE?.length) return [];

      return dataSLA.DATA_TABLE.map((item, index) => ({
        key: item?.NO_PP || `row-${index}`,
        nomor_pk: item?.NO_PP || "-",
        nama_paket: item?.NAMA_PAKET || "-",
        sumber_dana: item?.SUMBER_DANA || "-",
        metode: item?.METODE || "-",
        nilai: item?.NILAI
          ? `Rp ${new Intl.NumberFormat("id-ID").format(item.NILAI)}`
          : "-",
        nama_vendor: item?.NAMA_VENDOR || "-",
        bidang: item?.BIDANG || "-",
        wilayah: item?.WILAYAH || "-",
        tanggal: item?.TANGGAL_APPROVAL_SPPBJ || "-",
      }));
    } catch (error) {
      console.error("Error mapping table data:", error);
      return [];
    }
  };

  const tableData = getTableData();
  const { val: nilai_tt, unit: Unit_tt } = formatNominal(
    slaCard?.nilai_tt ?? 0
  );
  const { val: nilai_pl, unit: Unit_pl } = formatNominal(
    slaCard?.nilai_pl ?? 0
  );

  return (
    <>
      {/* Dropdown Section */}
      <div className="dropdown-section">
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={24} md={12} xl={8} xxl={8}>
            <Select
              className="custom-dropdown-fixed"
              placeholder={selectedBidang || "Semua Bidang"}
              value={selectedBidang || undefined}
              onChange={setSelectedBidang}
              allowClear
              showSearch
              optionFilterProp="children"
              filterOption={(input, option) =>
                option?.children?.toLowerCase().includes(input.toLowerCase())
              }
              notFoundContent="Tidak ada data ditemukan"
              style={{ width: "100%" }}
            >
              {dataKategori?.bidang?.map((item, index) => (
                <Option key={index} value={item}>
                  {item}
                </Option>
              ))}
            </Select>
          </Col>

          <Col xs={24} sm={24} md={12} xl={8} xxl={8}>
            <Select
              className="custom-dropdown-fixed"
              placeholder={selectedWilayah || "Semua Wilayah"}
              value={selectedWilayah || undefined}
              onChange={setSelectedWilayah}
              allowClear
              showSearch
              optionFilterProp="children"
              filterOption={(input, option) =>
                option?.children?.toLowerCase().includes(input.toLowerCase())
              }
              notFoundContent="Tidak ada data ditemukan"
              style={{ width: "100%" }}
            >
              {dataKategori?.wilayah?.map((item, index) => (
                <Option key={index} value={item}>
                  {item}
                </Option>
              ))}
            </Select>
          </Col>

          <Col xs={24} sm={24} md={24} xl={8} xxl={8}>
            <Select
              className="custom-dropdown-fixed"
              placeholder={selectedVendor || "Semua Vendor"}
              value={selectedVendor || undefined}
              onChange={setSelectedVendor}
              allowClear
              showSearch
              optionFilterProp="children"
              filterOption={(input, option) =>
                option?.children?.toLowerCase().includes(input.toLowerCase())
              }
              notFoundContent="Tidak ada data ditemukan"
              style={{ width: "100%" }}
            >
              {dataKategori?.vendor?.map((item, index) => (
                <Option key={index} value={item}>
                  {item}
                </Option>
              ))}
            </Select>
          </Col>
        </Row>
      </div>

      <h1 className="dashboard-title">
        RATA-RATA PENYELESAIAN PAKET SESUAI SLA
      </h1>

      {/* Cards Section */}
      <Row gutter={[16, 16]} className="cards-section">
        <Col xs={24} sm={12} md={6} lg={6} xl={12}>
          <Card className="dashboard-card card-durasi-tender">
            <div className="card-content">
              <div className="card-header">
                <p className="card-title">RATA-RATA DURASI TENDER TERBATAS</p>
              </div>
              <div className="card-value">
                <h1 className="card-number">
                  <CountUp
                    end={dataSLA?.DATA_CARD?.RATA_DURASI_TENDER_TERBATAS ?? 0}
                    decimals={2}
                    duration={2}
                  />{" "}
                  HARI
                </h1>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6} lg={6} xl={12}>
          <Card className="dashboard-card card-durasi-penunjukan">
            <div className="card-content">
              <div className="card-header">
                <p className="card-title">
                  RATA-RATA DURASI PENUNJUKAN LANGSUNG
                </p>
              </div>
              <div className="card-value">
                <h1 className="card-number">
                  <CountUp
                    end={
                      dataSLA?.DATA_CARD?.RATA_DURASI_PENUNJUKAN_LANGSUNG ?? 0
                    }
                    decimals={2}
                    duration={2}
                  />{" "}
                  HARI
                </h1>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <h1 className="dashboard-title">
        PERINCIAN PAKET PER BIDANG/WILAYAH/VENDOR
      </h1>

      <p className="p-title">
        <b>Tender Terbatas</b>
      </p>

      <Row gutter={[16, 16]} className="cards-section">
        <Col xs={24} sm={12} md={6} lg={6} xl={8}>
          <Card className="dashboard-card card-jumlah-paket">
            <div className="card-content">
              <div className="card-header">
                <p className="card-title">JUMLAH PAKET</p>
              </div>
              <div className="card-value">
                <h1 className="card-number">
                  <CountUp
                    end={slaCard?.jumlah_tt ?? 0}
                    decimals={0}
                    duration={2}
                  />{" "}
                  PAKET
                </h1>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6} lg={6} xl={8}>
          <Card className="dashboard-card card-nilai-paket">
            <div className="card-content">
              <div className="card-header">
                <p className="card-title">NILAI PAKET</p>
              </div>
              <div className="card-value">
                <h1 className="card-number">
                  Rp <CountUp end={nilai_tt} decimals={3} duration={2} />{" "}
                  {Unit_tt}
                </h1>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6} lg={6} xl={8}>
          <Card className="dashboard-card card-persentase-paket">
            <div className="card-content">
              <div className="card-header">
                <p className="card-title">Persentase</p>
              </div>
              <div className="card-value">
                <h1 className="card-number">
                  <CountUp
                    end={slaCard?.persentase_tt ?? 0}
                    decimals={2}
                    duration={2}
                  />
                  %
                </h1>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <p className="p-title">
        <b>Penunjukkan Langsung</b>
      </p>

      <Row gutter={[16, 16]} className="cards-section">
        <Col xs={24} sm={12} md={6} lg={6} xl={8}>
          <Card className="dashboard-card card-jumlah-paket">
            <div className="card-content">
              <div className="card-header">
                <p className="card-title">JUMLAH PAKET</p>
              </div>
              <div className="card-value">
                <h1 className="card-number">
                  <CountUp
                    end={slaCard?.jumlah_pl ?? 0}
                    decimals={0}
                    duration={2}
                  />{" "}
                  PAKET
                </h1>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6} lg={6} xl={8}>
          <Card className="dashboard-card card-nilai-paket">
            <div className="card-content">
              <div className="card-header">
                <p className="card-title">NILAI PAKET</p>
              </div>
              <div className="card-value">
                <h1 className="card-number">
                  Rp <CountUp end={nilai_pl} decimals={3} duration={2} />{" "}
                  {Unit_pl}
                </h1>
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6} lg={6} xl={8}>
          <Card className="dashboard-card card-persentase-paket">
            <div className="card-content">
              <div className="card-header">
                <p className="card-title">Persentase</p>
              </div>
              <div className="card-value">
                <h1 className="card-number">
                  <CountUp
                    end={slaCard?.persentase_pl ?? 0}
                    decimals={2}
                    duration={2}
                  />
                  %
                </h1>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Table Section */}
      <div>
        <Table
          rowKey="nomor_pk"
          columns={columnsFixed}
          dataSource={tableData}
          loading={{
            spinning: loading || !dataSLA,
            tip: "Memuat data...",
          }}
          pagination={{
            total: tableData.length,
            showTotal: (total) => `Total Data: ${total}`,
            showSizeChanger: true,
            showQuickJumper: true,
            className: "custom-pagination",
            responsive: true,
          }}
          scroll={{ x: 1200, y: 1800 }}
          className="custom-table"
          size="small"
          locale={{
            emptyText:
              dataSLA?.DATA_TABLE?.length === 0
                ? "Tidak ada data"
                : "Sedang memuat data...",
          }}
          bordered
        />
      </div>
    </>
  );
}
