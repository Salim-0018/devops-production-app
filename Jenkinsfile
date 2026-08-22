pipeline {
    agent any

    environment {
        APP_NAME = 'devops-production'
        NAMESPACE = 'devops-production'
        BACKEND_IMAGE = 'devops-production-backend:latest'
        FRONTEND_IMAGE = 'devops-production-frontend:latest'
        KIND_CLUSTER = 'kind-kube-cluster'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Backend Install') {
            steps {
                sh '''
                    cd backend
                    npm install
                '''
            }
        }

        stage('Frontend Build') {
            steps {
                sh '''
                    cd frontend
                    npm install
                    npm run build
                '''
            }
        }

        stage('Docker Build') {
            steps {
                sh '''
                    docker build -t ${BACKEND_IMAGE} ./backend
                    docker build -t ${FRONTEND_IMAGE} ./frontend
                '''
            }
        }

        stage('Load Images into Kind') {
            steps {
                sh '''
                    kind load docker-image ${BACKEND_IMAGE} --name ${KIND_CLUSTER}
                    kind load docker-image ${FRONTEND_IMAGE} --name ${KIND_CLUSTER}
                '''
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                    kubectl apply -f k8s/
                '''
            }
        }

        stage('Rollout Status') {
            steps {
                sh '''
                    kubectl rollout status deployment/backend -n ${NAMESPACE} --timeout=120s
                    kubectl rollout status deployment/frontend -n ${NAMESPACE} --timeout=120s
                    kubectl rollout status deployment/mysql -n ${NAMESPACE} --timeout=120s
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    kubectl get pods -n ${NAMESPACE}
                    kubectl get svc -n ${NAMESPACE}
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'CI/CD Pipeline failed!'
        }
    }
}
