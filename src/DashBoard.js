import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Table,
  Spinner,
  Alert,
  FormControl,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./DashBoard.css";

const API_BASE_URL = "http://localhost:8000/api";

const DashBoard = () => {
  const [checks, setChecks] = useState([]);
  const [filteredChecks, setFilteredChecks] = useState([]);
  const [formData, setFormData] = useState({
    check_number: "",
    payer_name: "",
    amount: "",
    date_received: "",
    memo: "",
  });
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [formError, setFormError] = useState("");

  // Filters & Sorting
  const [filterText, setFilterText] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // New check highlight
  const [newCheckId, setNewCheckId] = useState(null);

  // Fetch all checks
  const fetchChecks = async () => {
    setLoading(true);
    setFetchError("");
    try {
      const response = await axios.get(`${API_BASE_URL}/checks/`);
      // Sort newest first
      const sorted = response.data.sort(
        (a, b) => new Date(b.date_received) - new Date(a.date_received)
      );
      setChecks(sorted);
      setFilteredChecks(sorted);
    } catch (err) {
      setFetchError("❌ Failed to fetch checks. Please try again.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChecks();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    try {
      const response = await axios.post(`${API_BASE_URL}/checks/`, formData);
      const addedCheck = response.data;

      // Prepend new check to the state
      setChecks((prev) => [addedCheck, ...prev]);
      setFilteredChecks((prev) => [addedCheck, ...prev]);

      // Reset form
      setFormData({
        check_number: "",
        payer_name: "",
        amount: "",
        date_received: "",
        memo: "",
      });

      // Highlight new check
      setNewCheckId(addedCheck.id);
      setTimeout(() => setNewCheckId(null), 3000); // Remove highlight after 3s
    } catch (err) {
      setFormError("❌ Failed to add check. Please try again.");
      console.error("Form error:", err);
    }
  };

  // Sorting
  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") direction = "desc";
    setSortConfig({ key, direction });
  };

  const sortedChecks = React.useMemo(() => {
    let sortableChecks = [...filteredChecks];
    if (sortConfig.key) {
      sortableChecks.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return sortableChecks;
  }, [filteredChecks, sortConfig]);

  // Apply filters
  const applyFilters = () => {
    let temp = [...checks];
    if (filterText) temp = temp.filter((c) => c.payer_name.toLowerCase().includes(filterText.toLowerCase()));
    if (minAmount) temp = temp.filter((c) => Number(c.amount) >= Number(minAmount));
    if (maxAmount) temp = temp.filter((c) => Number(c.amount) <= Number(maxAmount));
    if (startDate) temp = temp.filter((c) => c.date_received >= startDate);
    if (endDate) temp = temp.filter((c) => c.date_received <= endDate);
    setFilteredChecks(temp);
  };

  const clearFilters = () => {
    setFilterText("");
    setMinAmount("");
    setMaxAmount("");
    setStartDate("");
    setEndDate("");
    setFilteredChecks(checks);
  };

  return (
    <div className="dashboard-bg p-4">
      <Container>
        {/* Summary Cards */}
        <Row className="mb-4">
          <Col md={4}>
            <Card className="summary-card total-checks">
              <Card.Body className="text-center">
                <h5>Total Checks</h5>
                <h2>{filteredChecks.length}</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="summary-card total-amount">
              <Card.Body className="text-center">
                <h5>Total Amount</h5>
                <h2>₹{filteredChecks.reduce((sum, c) => sum + Number(c.amount), 0).toFixed(2)}</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="summary-card total-payers">
              <Card.Body className="text-center">
                <h5>Unique Payers</h5>
                <h2>{[...new Set(filteredChecks.map((c) => c.payer_name))].length}</h2>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          {/* Left Form */}
          <Col md={4}>
            <Card className="shadow-lg border-0 dashboard-card">
              <Card.Body>
                <Card.Title className="mb-3 text-primary fw-bold">➕ Add New Check</Card.Title>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Check Number</Form.Label>
                    <Form.Control type="text" name="check_number" value={formData.check_number} onChange={handleChange} required />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Payer's Name</Form.Label>
                    <Form.Control type="text" name="payer_name" value={formData.payer_name} onChange={handleChange} required />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Amount</Form.Label>
                    <Form.Control type="number" step="0.01" name="amount" value={formData.amount} onChange={handleChange} required />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Date Received</Form.Label>
                    <Form.Control type="date" name="date_received" value={formData.date_received} onChange={handleChange} required />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Memo (Optional)</Form.Label>
                    <Form.Control type="text" name="memo" value={formData.memo} onChange={handleChange} />
                  </Form.Group>
                  {formError && <Alert variant="danger">{formError}</Alert>}
                  <Button type="submit" variant="success" className="w-100 custom-btn">
                    🚀 Add Check
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          {/* Right Table */}
          <Col md={8}>
            <Card className="shadow-lg border-0 dashboard-card">
              <Card.Body>
                <Card.Title className="mb-3 text-success fw-bold">📋 My Checks</Card.Title>

                {/* Filters */}
                <Row className="mb-3">
                  <Col md={6}><FormControl placeholder="Filter by payer" value={filterText} onChange={(e) => setFilterText(e.target.value)} /></Col>
                  <Col md={3}><FormControl type="number" placeholder="Min Amount" value={minAmount} onChange={(e) => setMinAmount(e.target.value)} /></Col>
                  <Col md={3}><FormControl type="number" placeholder="Max Amount" value={maxAmount} onChange={(e) => setMaxAmount(e.target.value)} /></Col>
                </Row>
                <Row className="mb-3">
                  <Col md={6}><FormControl type="date" placeholder="Start Date" value={startDate} onChange={(e) => setStartDate(e.target.value)} /></Col>
                  <Col md={6}><FormControl type="date" placeholder="End Date" value={endDate} onChange={(e) => setEndDate(e.target.value)} /></Col>
                </Row>
                <Row className="mb-3">
                  <Col md={6}><Button variant="primary" onClick={applyFilters}>Apply Filters</Button></Col>
                  <Col md={6}><Button variant="secondary" onClick={clearFilters}>Clear Filters</Button></Col>
                </Row>

                {loading ? (
                  <div className="d-flex justify-content-center p-3"><Spinner animation="border" variant="primary" /></div>
                ) : fetchError ? (
                  <Alert variant="danger">{fetchError}</Alert>
                ) : filteredChecks.length > 0 ? (
                  <div style={{ maxHeight: "305px", overflowY: "auto", border: "1px solid #ddd", borderRadius: "5px" }}>
                    <Table striped bordered hover responsive className="align-middle custom-table mb-0">
                      <thead>
                        <tr>
                          <th onClick={() => requestSort("check_number")} style={{ cursor: "pointer" }}>Check # 🔽</th>
                          <th onClick={() => requestSort("payer_name")} style={{ cursor: "pointer" }}>Payer 🔽</th>
                          <th onClick={() => requestSort("amount")} style={{ cursor: "pointer" }}>Amount 🔽</th>
                          <th onClick={() => requestSort("date_received")} style={{ cursor: "pointer" }}>Received 🔽</th>
                          <th>Memo</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sortedChecks.map((check) => (
                          <tr key={check.id} className={check.id === newCheckId ? "new-check" : ""}>
                            <td>{check.check_number}</td>
                            <td>{check.payer_name}</td>
                            <td>₹{check.amount}</td>
                            <td>{check.date_received}</td>
                            <td>{check.memo || "-"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                ) : (
                  <p className="text-muted">ℹ️ No checks found with this filter.</p>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default DashBoard;
