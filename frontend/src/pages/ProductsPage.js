import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { productAPI, reviewAPI } from "../services/api";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("");

  const categories = [
    { id: "", name: "Tous les produits" },
    { id: "1", name: "Costumes 3 pièces" },
    { id: "2", name: "Smokings" },
    { id: "3", name: "Costumes casual chic" },
    { id: "4", name: "Chemises" },
    { id: "5", name: "Accessoires" },
    { id: "6", name: "Chaussures" },
  ];

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const params = selectedCategory ? { categoryId: selectedCategory } : {};

        // Appels en parallèle : produits MySQL + stats avis MongoDB
        // Le call des stats est tolérant aux erreurs (fallback à {} si la route échoue)
        const [productsRes, statsRes] = await Promise.all([
          productAPI.getAll(params),
          reviewAPI.getStats().catch((err) => {
            console.warn("Stats avis indisponibles:", err);
            return { data: { stats: {} } };
          }),
        ]);

        const stats = statsRes.data?.stats || {};

        // Fusionner les stats dans chaque produit
        const productsWithStats = productsRes.data.products.map((p) => ({
          ...p,
          reviewCount: stats[p.id]?.reviewCount || 0,
          averageRating: stats[p.id]?.averageRating || 0,
        }));

        // Ordre personnalisé exact selon la maquette Figma (page Produits)
        const customOrder = {
          2: 1, // Costume Élégance Marine
          5: 2, // Costume Élégance Blanc
          1: 3, // Costume 3 pièces Élégance Noire
          3: 4, // Costume 3 pièces Gris Anthracite
          11: 5, // Costume Élégance Vert
          6: 6, // Costume Élégance Bleu Foncé
          4: 7, // Smoking Classique Noir
          12: 8, // Costume Élégance Bleu Roi
          7: 9, // Chemise Blanche Premium
          10: 10, // Richelieu Cuir Noir
          9: 11, // Nœud Papillon Noir Satin
          8: 12, // Cravate Soie Bleue
        };

        const sortedProducts = productsWithStats.sort((a, b) => {
          return (customOrder[a.id] || 999) - (customOrder[b.id] || 999);
        });

        setProducts(sortedProducts);
        setLoading(false);
      } catch (error) {
        console.error("Erreur chargement produits:", error);
        setLoading(false);
      }
    };

    loadProducts();
  }, [selectedCategory]);

  return (
    <Container className="my-5">
      <h1
        className="text-center mb-4"
        style={{ color: "#000000", fontWeight: "bold" }}
      >
        Notre Collection
      </h1>

      <Row className="mb-4">
        <Col md={4} className="mx-auto">
          <Form.Select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ border: "2px solid #00497c" }}
            translate="no"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {loading ? (
        <p className="text-center">Chargement...</p>
      ) : (
        <>
          <p className="text-center text-muted mb-4">
            {products.length} produit(s) trouvé(s)
          </p>

          <Row>
            {products.map((product) => (
              <Col key={product.id} md={4} lg={3} className="mb-4">
                <Card
                  className="h-100 shadow-sm"
                  style={{ border: "2px solid #000000" }}
                >
                  <Card.Img
                    variant="top"
                    src={
                      product.image_url ||
                      "https://via.placeholder.com/300x200?text=Costume"
                    }
                    style={{
                      height: "450px",
                      objectFit: "contain",
                      backgroundColor: "#f8f9fa",
                    }}
                  />
                  <Card.Body>
                    <Card.Title>{product.name}</Card.Title>
                    <Card.Text className="text-muted">
                      {product.description?.substring(0, 20)}...
                    </Card.Text>
                    <Card.Text className="mb-2" style={{ fontSize: "0.9rem" }}>
                      {product.reviewCount > 0 ? (
                        <>
                          <span style={{ color: "#FFA41C" }}>★</span>{" "}
                          <strong>{product.averageRating}</strong>{" "}
                          <span style={{ color: "#666" }}>
                            ({product.reviewCount} avis)
                          </span>
                        </>
                      ) : (
                        <span style={{ color: "#999" }}>Aucun avis</span>
                      )}
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center">
                      <h5
                        className="mb-0"
                        style={{ color: "#000000", fontWeight: "bold" }}
                      >
                        {parseFloat(product.base_price).toFixed(2)} €
                      </h5>
                      <Link to={`/products/${product.id}`}>
                        <Button
                          variant="primary"
                          size="sm"
                          style={{ backgroundColor: "#0074c7", border: "none" }}
                        >
                          Voir détails
                        </Button>
                      </Link>
                    </div>
                    {Boolean(product.is_featured) && (
                      <div className="mt-2">
                        <span
                          className="badge"
                          style={{
                            backgroundColor: "#D4AF37",
                            color: "#000000",
                          }}
                        >
                          ⭐ Recommandé
                        </span>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}

      {products.length === 0 && !loading && (
        <p className="text-center">
          Aucun produit trouvé dans cette catégorie.
        </p>
      )}
    </Container>
  );
}

export default ProductsPage;
