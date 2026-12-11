import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const plans = {
  monthly: { platinum: 899, diamond: 999},
  annually: { platinum: 699, diamond: 799},
};

const platinumFeatures = [
  "Direct messaging with potential co-founders",
  "100 connection request per day",
  "Blue tick verification",
  "validity of 90 days for your profile",
];

const diamondFeatures = [
  "Direct messaging with potential co-founders",
  "Unlimited connection requests",
  "Blue tick verification",
  "Profile highlighted in search results",
  "validity of 180 days for your profile",
];

/* Plain CSS (no Tailwind dependency) so colors + layout always apply */
const css = `
.pm-page{background:#FDFCF2;min-height:100vh;padding:48px 16px 80px;color:#14183A;font-family:'Newsreader',Georgia,serif;box-sizing:border-box}
.pm-page *{box-sizing:border-box}
.pm-wrap{max-width:900px;margin:0 auto}
.pm-head{display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center}
.pm-title{font-family:'Bricolage Grotesque',Impact,sans-serif;font-stretch:75%;font-weight:800;text-transform:uppercase;letter-spacing:-0.02em;line-height:1;font-size:34px;margin:0}
.pm-cards{display:flex;flex-direction:column;gap:28px;margin-top:56px;align-items:stretch}
.pm-card{border:1px solid #14183A;border-radius:22px;position:relative;flex:1;background:#FDFCF2;box-shadow:0 0 0 0 transparent;transition:background-color .2s ease,box-shadow .2s ease,transform .2s ease}
.pm-card:hover,.pm-card:focus-within{background:#E6A300;box-shadow:6px 6px 0 #B88200;transform:translate(-2px,-2px)}
.pm-plat{padding:32px 12px 12px}
.pm-center{text-align:center}
.pm-name{font-size:20px;margin:0;font-weight:400}
.pm-price{color:#293379;font-family:'Bricolage Grotesque',Impact,sans-serif;font-stretch:75%;font-weight:800;text-transform:uppercase;letter-spacing:-0.02em;line-height:1;font-size:40px;margin:14px 0 0}
.pm-sub{font-size:16px;margin:20px 0 0}
.pm-small{font-size:12px;margin:12px 0 0}
.pm-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px}
.pm-item{display:flex;gap:12px;align-items:flex-start;font-size:15px;line-height:1.3}
.pm-item svg{margin-top:3px;flex-shrink:0}
.pm-box{background:#FDFCF2;border:1px solid #14183A;border-radius:10px;padding:20px}
@media (min-width:768px){
  .pm-head{flex-direction:row;justify-content:center;gap:24px}
  .pm-title{font-size:40px}
  .pm-cards{flex-direction:row;align-items:flex-start;gap:22px}
  .pm-card{flex:1 1 0;min-width:0}
}
`;

const buttonStyle = {
  width: "100%",
  height: 40,
  marginTop: 22,
  borderRadius: 999,
  background: "#EE7302",
  color: "#FDFCF2",
  fontFamily: "'Bricolage Grotesque', sans-serif",
  fontWeight: 500,
  fontSize: 15,
  boxShadow: "none",
  border: "1px solid #14183A",
};

const triggerStyle = (active) => ({
  borderRadius: 999,
  padding: "6px 16px",
  fontSize: 11,
  fontWeight: 600,
  fontFamily: "'Bricolage Grotesque', sans-serif",
  background: active ? "#FDFCF2" : "transparent",
  color: active ? "#293379" : "#FDFCF2",
  boxShadow: "none",
});

const Feature = ({ children }) => (
  <li className="pm-item">
    <Check size={16} strokeWidth={2.5} />
    <span>{children}</span>
  </li>
);

const Premium = () => {
  const [billing, setBilling] = useState("monthly");
  const price = plans[billing];

  return (
    <div className="pm-page">
      <style>{css}</style>

      <div className="pm-wrap">
        {/* Heading + toggle */}
        <div className="pm-head">
          <h1 className="pm-title">Choose a plan that&apos;s right for you</h1>

          <Tabs value={billing} onValueChange={setBilling}>
            <TabsList
              style={{
                background: "#293379",
                borderRadius: 999,
                padding: 4,
                height: "auto",
              }}
            >
              <TabsTrigger
                value="monthly"
                style={triggerStyle(billing === "monthly")}
              >
                Monthly
              </TabsTrigger>
              <TabsTrigger
                value="annually"
                style={triggerStyle(billing === "annually")}
              >
                Annually
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Cards: stacked on mobile, side by side on desktop */}
        <div className="pm-cards">
          {/* Platinum */}
          <div className="pm-card pm-plat">
            <Badge
              style={{
                position: "absolute",
                top: -12,
                left: "50%",
                transform: "translateX(-50%)",
                background: "#293379",
                color: "#E6A300",
                border: "1px solid #14183A",
                borderRadius: 6,
                padding: "2px 10px",
                fontSize: 10,
                fontWeight: 700,
                textTransform: "uppercase",
                fontFamily: "'Bricolage Grotesque', sans-serif",
              }}
            >
              Free trial
            </Badge>

            <div className="pm-center" style={{ padding: "0 20px 20px" }}>
              <h2 className="pm-name">Platinum</h2>
              <p className="pm-price">₹0 to start</p>
              <p className="pm-sub">For individuals and small teams</p>
              <Button style={buttonStyle}>Start free trial</Button>
              <p className="pm-small">7 days free, then ₹{price.platinum}/mo</p>
            </div>

            <div className="pm-box">
              <ul className="pm-list">
                {platinumFeatures.map((f) => (
                  <Feature key={f}>{f}</Feature>
                ))}
              </ul>
            </div>
          </div>

          {/* Diamond */}
          <div className="pm-card pm-dia">
            <div className="pm-center" style={{ padding: "32px 28px 22px" }}>
              <h2 className="pm-name">Diamond</h2>
              <p className="pm-price">₹{price.diamond}/mo</p>
              <p className="pm-sub">For founders and startups</p>
              <Button style={{ ...buttonStyle, border: "1px solid #14183A" }}>
                Sign up
              </Button>
              <p className="pm-small">No commitment, cancel anytime.</p>
            </div>

            <div
              style={{
                borderTop: "1px solid #14183A",
                padding: "22px 28px 26px",
              }}
            >
              <h3
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  margin: "0 0 16px",
                }}
              >
                Everything in Platinum, plus:
              </h3>
              <ul className="pm-list">
                {diamondFeatures.map((f) => (
                  <Feature key={f}>{f}</Feature>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;
