FROM jenkins/jenkins:lts-jdk21

USER root

RUN apt-get update \
    && apt-get install -y curl ca-certificates nodejs npm docker.io \
    && curl -Lo /usr/local/bin/kind https://kind.sigs.k8s.io/dl/v0.23.0/kind-linux-amd64 \
    && chmod +x /usr/local/bin/kind \
    && curl -LO "https://dl.k8s.io/release/v1.27.3/bin/linux/amd64/kubectl" \
    && install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl \
    && rm -f kubectl \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

USER jenkins
