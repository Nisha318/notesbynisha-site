import React, { useState } from "react";
import Section from "./Section";

const About: React.FC = () => {
  // Drop a photo at app/public/images/headshot.jpg and it appears here.
  const [hasPhoto, setHasPhoto] = useState(true);

  return (
    <Section id="about" eyebrow="About" title="Security engineering grounded in infrastructure and operations">
      <div
        className={`grid gap-12 items-start ${
          hasPhoto ? "md:grid-cols-[1fr_280px]" : ""
        }`}
      >
        <div className="space-y-5 text-silver leading-relaxed text-lg max-w-3xl">
          <p>
            I’m a security engineer with a background in enterprise networking and
            cloud infrastructure. My work focuses on identity and access management,
            cloud security, security automation and continuous compliance.
          </p>
          <p>
            My career began in technology education before I transitioned into
            enterprise networking, cybersecurity engineering and cloud engineering.
            Years of supporting enterprise environments have given me a practical
            understanding of how infrastructure operates, how security controls are
            implemented and how configuration weaknesses can affect the systems they
            protect.
          </p>
          <p>
            I use cloud-native security services alongside Terraform, Python,
            PowerShell and GitHub Actions to engineer preventive, detective and
            corrective security controls. My DevSecOps work includes integrating
            security and compliance requirements into infrastructure deployment
            pipelines through infrastructure as code, policy as code, continuous
            monitoring and automated remediation.
          </p>
          <p>
            I taught myself to code as a teenager, and I still learn best by
            building. My independent engineering work focuses on Kubernetes and
            container security. This site is where I document my technical projects,
            research and lessons learned along the way.
          </p>
        </div>

        {hasPhoto && (
          <img
            src="/images/headshot.jpg"
            alt="Portrait of Nisha McDonnell"
            width={280}
            height={280}
            onError={() => setHasPhoto(false)}
            className="rounded-2xl border border-vibranium/30 object-cover w-full max-w-[280px] aspect-square"
          />
        )}
      </div>
    </Section>
  );
};

export default About;
