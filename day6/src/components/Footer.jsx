import React from "react";
import { Container, Navbar } from "react-bootstrap";

export default function Footer() {
  return (
    <>
      <Navbar
        bg="dark"
        variant="dark"
        className="mt-5"
        style={{ position: "fixed", bottom: "0", width: "100%" }}
      >
        <Container className="justify-content-center">
          <span className="text-white">
            © 2025 My Website. All rights reserved.
          </span>
        </Container>
      </Navbar>
    </>
  );
}
