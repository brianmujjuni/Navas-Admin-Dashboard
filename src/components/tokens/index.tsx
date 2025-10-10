import Header from "../../header";
import SearchSystem from "../../search_system";
import NavigationBar from "../../navbar";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { FaExchangeAlt, FaSearch } from "react-icons/fa";
import TokenList from "./tokenList";
import {
  BuyClientTokens,
  fetchClientTokens,
  getAllAvailableTokens,
} from "../../services/tokenService";
import SearchableMultiSelect from "../global/SearchableFilter";
import { getCookie } from "../../services/UserService";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

// Define interfaces for better type safety
interface Token {
  token_id: string;
  token_name: string;
  token_amount: string;
  token_currency: string;
  token_validity: string;
}

interface TokenOption {
  value: string;
  label: string;
}


export default function Index() {
  const [availableTokens, setAvailableTokens] = useState([]);
  const [selectedToken, setSelectedToken] = useState<string[]>([]); // Changed to single string
  const [telephone, setTelephone] = useState("");
  const [tokenAmount, setTokenAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const logedInClientId = getCookie("_stl_ggl_ctc");

  useEffect(() => {
    const fetchTokens = async () => {
      try {
        const res = await getAllAvailableTokens();
        const tokensData = res.map((token: Token) => ({
          value: token.token_id,
          label: `${token.token_name} ${token.token_amount} ${token.token_currency} ${token.token_validity} (hr/s)`,
        }));
        setAvailableTokens(tokensData);
      } catch (err) {
        setError("Failed to fetch available tokens");
        console.error("Error fetching tokens:", err);
      }
    };
    fetchTokens();
  }, []);

  const handleBuyToken = async () => {
    try {
      // Validation
      if (!logedInClientId) {
        setError("Please log in to purchase tokens");
        return;
      }
      if (!selectedToken) {
        setError("Please select a token");
        return;
      }
      if (!telephone) {
        setError("Please enter your mobile number");
        return;
      }
      if (
        !tokenAmount ||
        isNaN(Number(tokenAmount)) ||
        Number(tokenAmount) <= 0
      ) {
        setError("Please enter a valid token quantity");
        return;
      }

      const res = await BuyClientTokens(
        logedInClientId,
        selectedToken[0],
        tokenAmount,
        telephone
      );
      if (res) {
        toast.info(
          "Please complete the payment to finalize your token purchase."
        );
      }
      setSelectedToken([]);
      setTelephone("");
      setTokenAmount("");
      // Add success feedback here
      setError(null);
    } catch (err) {
      setError("Failed to purchase token");
      console.error("Error purchasing token:", err);
    }
  };



  return (
    <div className="wrapper d-flex flex-column min-vh-100">
      <Header />
      <SearchSystem />
      <NavigationBar />
      <Container fluid>
        <h1 className="mt-4">Tokens</h1>
        <p>Manage Tokens</p>
        {error && <div className="alert alert-danger">{error}</div>}
        <Row>
          <TokenList />
          <Col md={6}>
            <Card className="shadow-sm">
              <Card.Body>
                <div>
                  <h5 className="mb-3">Buy Token</h5>
                  <p className="text-muted">
                    Purchase new tokens to extend your service period.
                  </p>
                </div>
                <Form.Group className="mb-3">
                  <SearchableMultiSelect
                    options={availableTokens}
                    selectedValues={selectedToken}
                    onChange={setSelectedToken}
                    placeholder="Select Your Token choice..."
                    searchPlaceholder="Select Your  Token choice..."
                  />
                  <Row className="mt-2">
                    <Col md={6}>
                      <Form.Group controlId="formDeviceName">
                        <Form.Label>Mobile Number</Form.Label>
                        <Form.Control
                          type="tel"
                          placeholder="Enter mobile number"
                          required
                          value={telephone}
                          onChange={(e) => setTelephone(e.target.value)}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="formTokenAmount">
                        <Form.Label>Token Quantity</Form.Label>
                        <Form.Control
                          type="number"
                          placeholder="Enter number of tokens"
                          required
                          value={tokenAmount}
                          onChange={(e) => setTokenAmount(e.target.value)}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Col md={12} className="mt-3 text-end">
                    <Button variant="primary" onClick={handleBuyToken}>
                      Buy Token
                    </Button>
                  </Col>
                </Form.Group>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
