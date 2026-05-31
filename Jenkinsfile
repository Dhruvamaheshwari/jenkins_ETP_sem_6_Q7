pipeline{
    agent any


    tools{
        nodejs "NODE22"
    }

    triggers{
        pollSCM "H/2 * * * *"
    }

    environment{
        DOCKER_IMAGE = "dhruvamaheshwari47/etp_7"
        DOCKER_TAG = "latest"
        CONTAINER_NAME = "etp_7"
        PORT = 4000
    }

    stages{
        stage("clone")
        {
            steps{
                git url: "https://github.com/Dhruvamaheshwari/jenkins_ETP_sem_6_Q7.git",
                branch: "main"
            }
        }
        stage("install all dependency")
        {
            steps{
                bat "npm i"
            }
        }
        stage("build the docker image")
        {
            steps{
                bat "docker build -t ${DOCKER_IMAGE}:${DOCKER_TAG} ."
            }
        }
        stage("loign the docker hub and push the image on docker hub")
        {
            steps{
                withCredentials([
                    usernamePassword(
                        credentialsId:"dockerhub",
                        usernameVariable:"DOCKER_USERNAME",
                        passwordVariable:"DOCKER_PASSWORD"
                    )
                ]){
                    bat 
                    """
                        echo %DOCKER_PASSWORD%| docker login -u %DOCKER_USERNAME% --password-stdin
                        docker push ${DOCKER_IMAGE}:${DOCKER_TAG}
                    """
                }
            }
        }
        stage("stop the old container")
        {
            steps{
                bat "docker rm -f ${CONTAINER_NAME}"
            }
        }
        stage("re-run the container")
        {
            steps{
                bat "docker run -d -p ${PORT}:4000 --name ${CONTAINER_NAME} ${DOCKER_IMAGE}:${DOCKER_TAG}"
            }
        }
    }
    post{
        success{
            echo "pipeline done."
        }
    }
}