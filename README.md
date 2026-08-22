# CI/CD test
# 🚀 DevOps Production App

A production-style DevOps project demonstrating **Docker, Kubernetes, Jenkins CI/CD, Helm, Prometheus, Grafana, and Terraform**.

The project deploys a containerized application on a local Kubernetes cluster using **Kind**, automates deployment with **Jenkins**, and provides monitoring through **Prometheus + Grafana**.

---

## 🏗️ Architecture

```text
                     ┌─────────────────────┐
                     │      Developer      │
                     │   Git Push / Commit │
                     └──────────┬──────────┘
                                │
                                ▼
                     ┌─────────────────────┐
                     │       GitHub        │
                     └──────────┬──────────┘
                                │
                                ▼
                     ┌─────────────────────┐
                     │       Jenkins       │
                     │      CI / CD        │
                     └──────────┬──────────┘
                                │
                    Docker Build / Deploy
                                │
                                ▼
              ┌─────────────────────────────────┐
              │       Kubernetes (Kind)         │
              │                                 │
              │  ┌────────────┐ ┌────────────┐ │
              │  │  Frontend  │ │  Backend   │ │
              │  │  2 Replicas│ │  2 Replicas│ │
              │  └────────────┘ └────────────┘ │
              │                                 │
              │          ┌──────────┐           │
              │          │  MySQL   │           │
              │          └──────────┘           │
              └────────────────┬────────────────┘
                               │
                               ▼
                 ┌─────────────────────────┐
                 │     Monitoring Stack    │
                 │                         │
                 │      Prometheus         │
                 │          +              │
                 │        Grafana           │
                 │          +              │
                 │    Node Exporter        │
                 │          +              │
                 │   Kube State Metrics    │
                 └─────────────────────────┘
```

---

## ✨ Features

* 🐳 Docker containerization
* ☸️ Kubernetes deployment
* 🔧 Kind local Kubernetes cluster
* 🔄 Jenkins CI/CD pipeline
* 📦 Helm package management
* 📊 Prometheus monitoring
* 📈 Grafana dashboards
* 🖥️ Node Exporter
* ☸️ Kubernetes State Metrics
* 🗄️ MySQL database
* 🏗️ Terraform infrastructure configuration
* 🔐 Kubernetes Secrets
* 🔁 Multiple application replicas
* 🩺 Kubernetes health monitoring

---

## 🛠️ Technology Stack

| Technology         | Purpose                       |
| ------------------ | ----------------------------- |
| Linux              | Development environment       |
| Docker             | Containerization              |
| Kubernetes         | Container orchestration       |
| Kind               | Local Kubernetes cluster      |
| Jenkins            | CI/CD                         |
| Helm               | Kubernetes package management |
| Prometheus         | Metrics collection            |
| Grafana            | Monitoring dashboards         |
| Node Exporter      | Node metrics                  |
| Kube State Metrics | Kubernetes metrics            |
| MySQL              | Database                      |
| Terraform          | Infrastructure as Code        |
| Git/GitHub         | Version control               |

---

# 📁 Project Structure

```text
devops-production-app/
│
├── docker/
│   ├── frontend/
│   └── backend/
│
├── jenkins/
│   └── Jenkinsfile
│
├── k8s/
│   ├── namespace.yaml
│   ├── frontend-deployment.yaml
│   ├── frontend-service.yaml
│   ├── backend-deployment.yaml
│   ├── backend-service.yaml
│   ├── mysql-deployment.yaml
│   └── mysql-service.yaml
│
├── terraform/
│   └── ...
│
├── README.md
└── ...
```

---

# ⚙️ Prerequisites

Install the following:

* Docker
* kubectl
* Kind
* Helm
* Git
* Jenkins
* Terraform

Check installations:

```bash
docker --version
kubectl version --client
kind --version
helm version
git --version
terraform --version
```

---

# 1️⃣ Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd devops-production-app
```

---

# 2️⃣ Create Kind Cluster

Create the Kubernetes cluster:

```bash
kind create cluster --name kind-kube-cluster
```

Check cluster:

```bash
kubectl get nodes
```

Expected:

```text
NAME                              STATUS   ROLES
kind-kube-cluster-control-plane   Ready    control-plane
```

Export kubeconfig if required:

```bash
kind export kubeconfig --name kind-kube-cluster
```

---

# 3️⃣ Create Application Namespace

```bash
kubectl create namespace devops-production
```

Verify:

```bash
kubectl get namespaces
```

---

# 4️⃣ Deploy Application

Apply Kubernetes manifests:

```bash
kubectl apply -f k8s/
```

Check deployments:

```bash
kubectl get deployments -n devops-production
```

Check pods:

```bash
kubectl get pods -n devops-production
```

Expected:

```text
backend-xxxxx    1/1   Running
backend-xxxxx    1/1   Running
frontend-xxxxx   1/1   Running
frontend-xxxxx   1/1   Running
mysql-xxxxx      1/1   Running
```

Check services:

```bash
kubectl get svc -n devops-production
```

---

# 5️⃣ Access Application

Use port forwarding:

```bash
kubectl port-forward \
-n devops-production svc/frontend 8090:80 \
--address=0.0.0.0
```

Open:

```text
http://localhost:8090
```

---

# 6️⃣ Jenkins CI/CD

Jenkins is used to automate:

```text
GitHub
   ↓
Jenkins
   ↓
Docker Build
   ↓
Docker Image
   ↓
Kubernetes Deployment
   ↓
Application
```

Start Jenkins:

```bash
docker run -d \
  --name jenkins-node \
  --network kind \
  -p 8082:8080 \
  -p 50002:50000 \
  -v jenkins_home:/var/jenkins_home \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -v ~/.kube/config:/var/jenkins_home/.kube/config:ro \
  my-jenkins-node:latest
```

Check:

```bash
docker ps --filter name=jenkins-node
```

Jenkins:

```text
http://localhost:8082
```

---

# 7️⃣ Verify Jenkins Kubernetes Access

Because Jenkins runs inside Docker, the Kubernetes API endpoint must be reachable from the Jenkins container.

Check:

```bash
docker exec jenkins-node kubectl get nodes
```

Expected:

```text
NAME                              STATUS   ROLES
kind-kube-cluster-control-plane   Ready    control-plane
```

Check application:

```bash
docker exec jenkins-node \
kubectl get pods -n devops-production
```

---

# 8️⃣ Monitoring Stack

This project uses:

```text
Prometheus
     │
     ├── Node Exporter
     ├── Kube State Metrics
     ├── Kubernetes Metrics
     └── Application Metrics
              │
              ▼
           Grafana
```

Create monitoring namespace:

```bash
kubectl create namespace monitoring
```

Add Prometheus Helm repository:

```bash
helm repo add prometheus-community \
https://prometheus-community.github.io/helm-charts
```

Update repositories:

```bash
helm repo update
```

Install kube-prometheus-stack:

```bash
helm install monitoring \
prometheus-community/kube-prometheus-stack \
-n monitoring
```

---

# 9️⃣ Verify Monitoring

```bash
kubectl get pods -n monitoring
```

All important pods should eventually show `Running`.

Example:

```text
monitoring-grafana                         3/3   Running
monitoring-kube-prometheus-operator       1/1   Running
monitoring-kube-state-metrics              1/1   Running
monitoring-prometheus-node-exporter       1/1   Running
prometheus-...                             2/2   Running
alertmanager-...                           2/2   Running
```

---

# 🔟 Access Grafana

Get Grafana password:

```bash
kubectl get secret monitoring-grafana \
-n monitoring \
-o jsonpath="{.data.admin-password}" | base64 -d
```

Username:

```text
admin
```

Port forward:

```bash
kubectl port-forward \
-n monitoring svc/monitoring-grafana 3000:80 \
--address=0.0.0.0
```

Open:

```text
http://localhost:3000
```

Login:

```text
Username: admin
Password: <generated-password>
```

---

# 📊 Grafana Dashboard

After logging into Grafana, import Kubernetes monitoring dashboards.

Recommended dashboards:

### Kubernetes Cluster Monitoring

Use a Kubernetes cluster dashboard showing:

* CPU usage
* Memory usage
* Pod count
* Node status
* Namespace usage
* Network traffic
* Container resources

### Node Exporter

Use a Node Exporter dashboard for:

* CPU
* RAM
* Disk
* Network
* Load average
* Filesystem usage

The dashboards can be imported from Grafana's dashboard library using their dashboard IDs.

---

# 🔎 Prometheus

Check Prometheus:

```bash
kubectl get svc -n monitoring
```

Prometheus service:

```text
monitoring-kube-prometheus-prometheus
```

Port forward:

```bash
kubectl port-forward \
-n monitoring \
svc/monitoring-kube-prometheus-prometheus 9090:9090 \
--address=0.0.0.0
```

Open:

```text
http://localhost:9090
```

Check readiness:

```bash
curl http://localhost:9090/-/ready
```

Expected:

```text
Prometheus Server is Ready.
```

---

# 📈 Useful Prometheus Metrics

Example queries:

### CPU Usage

```promql
rate(container_cpu_usage_seconds_total[5m])
```

### Memory Usage

```promql
container_memory_working_set_bytes
```

### Running Pods

```promql
count(kube_pod_info)
```

### Node CPU

```promql
100 - (avg by(instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)
```

### Node Memory

```promql
100 * (1 - node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)
```

---

# 🚨 Prometheus Alerts

The kube-prometheus-stack provides Kubernetes alerting rules.

Check:

```bash
kubectl get prometheusrules -n monitoring
```

Example alerts include:

* High CPU
* High memory
* Node down
* Pod crash
* Kubernetes API issues
* Disk space issues
* Prometheus problems
* Kubelet problems

---

# 🔧 Troubleshooting

## Kubernetes connection refused inside Jenkins

Check:

```bash
docker exec jenkins-node kubectl get nodes
```

If you see:

```text
The connection to the server 127.0.0.1:xxxxx was refused
```

check:

```bash
docker exec jenkins-node \
kubectl config view --minify \
-o jsonpath='{.clusters[0].cluster.server}{"\n"}'
```

The Kubernetes API address must be reachable from the Jenkins container.

---

## Check Jenkins network

```bash
docker inspect jenkins-node \
-f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}'
```

Check Kind control-plane IP:

```bash
docker inspect \
-f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' \
kind-kube-cluster-control-plane
```

---

## Grafana not accessible

Check:

```bash
kubectl get pods -n monitoring
```

Then:

```bash
kubectl get svc -n monitoring
```

Make sure Grafana is:

```text
3/3 Running
```

Then run:

```bash
kubectl port-forward \
-n monitoring \
svc/monitoring-grafana 3000:80 \
--address=0.0.0.0
```

---

## Prometheus not ready

Check:

```bash
kubectl get pods -n monitoring
```

Then:

```bash
kubectl describe pod \
prometheus-monitoring-kube-prometheus-prometheus-0 \
-n monitoring
```

Check logs:

```bash
kubectl logs \
-n monitoring \
prometheus-monitoring-kube-prometheus-prometheus-0 \
-c prometheus
```

---

# 🧹 Cleanup

Delete application:

```bash
kubectl delete namespace devops-production
```

Delete monitoring:

```bash
helm uninstall monitoring -n monitoring
```

Delete monitoring namespace:

```bash
kubectl delete namespace monitoring
```

Delete Kind cluster:

```bash
kind delete cluster --name kind-kube-cluster
```

---

# 🎯 DevOps Concepts Demonstrated

This project demonstrates practical knowledge of:

* Linux
* Git
* GitHub
* Docker
* Docker networking
* Docker volumes
* Docker Compose
* Kubernetes
* Pods
* Deployments
* Services
* Namespaces
* ConfigMaps
* Secrets
* Kind
* Jenkins
* CI/CD
* Helm
* Prometheus
* Grafana
* Node Exporter
* Kube State Metrics
* PrometheusRule
* ServiceMonitor
* Terraform
* Infrastructure as Code
* Monitoring
* Troubleshooting

---

# 📌 Project Goal

The goal of this project is to simulate a real-world production DevOps environment where an application is:

```text
Developed
   ↓
Version Controlled
   ↓
Containerized
   ↓
Automatically Built
   ↓
Deployed to Kubernetes
   ↓
Monitored with Prometheus
   ↓
Visualized with Grafana
```

---

# 👨‍💻 Author

**Salim Khan**

DevOps Engineer | Docker | Kubernetes | Jenkins | AWS | Terraform | Monitoring

---

## ⭐ If you find this project useful

Give the repository a ⭐ on GitHub and feel free to improve the project with additional CI/CD, cloud deployment, security, logging, and observability features.
