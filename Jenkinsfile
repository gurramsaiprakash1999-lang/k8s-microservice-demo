pipeline {
    agent any

    environment {
        DOCKER_USER = 'prakash0630' // Replace with your actual Docker Hub username
        IMAGE_NAME  = 'microservice-app'
        REGISTRY    = 'docker.io'
    }

    stages {
        stage('Checkout Source Code') {
            steps {
                git branch: 'main', url: 'https://github.com/gurramsaiprakash1999-lang/k8s-microservice-demo.git'
            }
        }

        stage('Run Unit Tests') {
            steps {
                sh 'npm install'
                sh 'npm test'
            }
        }

        stage('Build & Push Docker Image') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'docker-hub-credentials', usernameVariable: 'DOCKER_USER_VAR', passwordVariable: 'DOCKER_PASS_VAR')]) {
                    sh """
                        docker build -t ${DOCKER_USER}/${IMAGE_NAME}:${BUILD_NUMBER} .
                        docker build -t ${DOCKER_USER}/${IMAGE_NAME}:latest .
                        echo \$DOCKER_PASS_VAR | docker login -u \$DOCKER_USER_VAR --password-stdin
                        docker push ${DOCKER_USER}/${IMAGE_NAME}:${BUILD_NUMBER}
                        docker push ${DOCKER_USER}/${IMAGE_NAME}:latest
                    """
                }
            }
        }

        stage('Deploy to Kubernetes (Rolling Update)') {
            steps {
                sh """
                    sed -i 's|DOCKER_USER_PLACEHOLDER|${DOCKER_USER}|g' deployment.yaml
                    sed -i 's|BUILD_NUMBER|${BUILD_NUMBER}|g' deployment.yaml
                    kubectl apply -f deployment.yaml
                    kubectl rollout status deployment/microservice-deployment
                """
            }
        }
    }

    post {
        success {
            echo "CI/CD Pipeline succeeded! Microservice deployed successfully."
        }
        failure {
            echo "Pipeline failed. Initiating automatic rollback on Kubernetes..."
            sh "kubectl rollout undo deployment/microservice-deployment || true"
        }
    }
}
