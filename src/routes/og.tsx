import { createFileRoute } from "@tanstack/react-router";
import { ImageResponse } from "@vercel/og";

export const Route = createFileRoute("/og")({
  server: {
    handlers: {
      GET: async () => {
        return new ImageResponse(
          (
            <div
              style={{
                width: "1200px",
                height: "630px",
                display: "flex",
                position: "relative",
                background: "#050505",
                color: "white",
                fontFamily:
                  "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont",
                overflow: "hidden",
              }}
            >
              {/* Background Glow */}
              <div
                style={{
                  position: "absolute",
                  top: "-140px",
                  left: "-120px",
                  width: "420px",
                  height: "420px",
                  borderRadius: "9999px",
                  background: "#645AE1",
                  opacity: 0.22,
                  filter: "blur(90px)",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  bottom: "-150px",
                  right: "-120px",
                  width: "460px",
                  height: "460px",
                  borderRadius: "9999px",
                  background: "#8B98EC",
                  opacity: 0.2,
                  filter: "blur(100px)",
                }}
              />

              {/* Left */}
              <div
                style={{
                  width: "54%",
                  padding: "64px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  zIndex: 10,
                }}
              >
                {/* Brand */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "18px",
                    marginBottom: "36px",
                  }}
                >
                  <img
                    src="https://yourdomain.com/logo.png"
                    width="56"
                    height="56"
                  />

                  <div
                    style={{
                      fontSize: "34px",
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Perspective
                  </div>
                </div>

                {/* Heading */}
                <div
                  style={{
                    fontSize: "78px",
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-0.05em",
                    marginBottom: "24px",
                  }}
                >
                  See Both Sides.
                </div>

                <div
                  style={{
                    fontSize: "78px",
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-0.05em",
                    background:
                      "linear-gradient(90deg,#645AE1 0%,#8B98EC 100%)",
                    color: "transparent",
                    backgroundClip: "text",
                    marginBottom: "30px",
                  }}
                >
                  Think Better.
                </div>

                <div
                  style={{
                    fontSize: "30px",
                    color: "rgba(255,255,255,0.72)",
                    lineHeight: 1.45,
                    maxWidth: "520px",
                  }}
                >
                  Balanced AI reasoning for any topic. Break echo chambers and
                  make smarter decisions.
                </div>
              </div>

              {/* Right Card */}
              <div
                style={{
                  width: "46%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingRight: "60px",
                  zIndex: 10,
                }}
              >
                <div
                  style={{
                    width: "480px",
                    height: "430px",
                    borderRadius: "36px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    backdropFilter: "blur(20px)",
                    display: "flex",
                    overflow: "hidden",
                    boxShadow:
                      "0 30px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.04)",
                  }}
                >
                  {/* FOR */}
                  <div
                    style={{
                      width: "50%",
                      padding: "34px",
                      borderRight: "1px solid rgba(255,255,255,0.07)",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "28px",
                        fontWeight: 700,
                        color: "#8B98EC",
                        marginBottom: "28px",
                      }}
                    >
                      FOR
                    </div>

                    {[
                      "Innovation",
                      "Opportunity",
                      "Scientific Growth",
                    ].map((item) => (
                      <div
                        key={item}
                        style={{
                          fontSize: "24px",
                          color: "white",
                          marginBottom: "20px",
                        }}
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  {/* AGAINST */}
                  <div
                    style={{
                      width: "50%",
                      padding: "34px",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "28px",
                        fontWeight: 700,
                        color: "#645AE1",
                        marginBottom: "28px",
                      }}
                    >
                      AGAINST
                    </div>

                    {[
                      "Cost",
                      "Risk",
                      "Ethical Trade-offs",
                    ].map((item) => (
                      <div
                        key={item}
                        style={{
                          fontSize: "24px",
                          color: "white",
                          marginBottom: "20px",
                        }}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ),
          {
            width: 1200,
            height: 630,
          }
        );
      },
    },
  },
});