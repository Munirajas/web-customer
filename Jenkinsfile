pipeline {
    environment {
        APP_NAME = 'customerweb'
    }
    triggers {
        parameterizedCron('''
                0 11 * * * %BRANCH_NAME=releases/dev;BUILD_ENV=dev
        ''')
    }
    parameters {
        choice choices: ['dev', 'qa', 'prod'], description: 'Build/Deploy ENV', name: 'BUILD_ENV'
    }
    options {
        buildDiscarder logRotator(artifactDaysToKeepStr: '', artifactNumToKeepStr: '', daysToKeepStr: '14', numToKeepStr: '10')
        //copyArtifactPermission "/SysAdmin/${env.APP_NAME}_deploy"
    }
    agent any
    stages {
        stage('Run the build') {
            steps {
                script {
                    try {
                        env.COMMIT_TAG = "${env.BRANCH_NAME}"
                    }
                    catch (err) {
                        env.COMMIT_TAG = "${env.TAG_NAME}"
                    }
                    def build_job = build(job: "/SysAdmin/${env.APP_NAME}_deploy", parameters: [
                                                          string(name: 'COMMIT_TAG', value: "${env.COMMIT_TAG}"),
                                                          string(name: 'APP_NAME', value: "${env.APP_NAME}"),
                                                          string(name: 'Workspace_Home', value: "${WORKSPACE}"),
                                                          string(name: 'BUILD_ENV', value: "${env.BUILD_ENV}"),
                                                         ])
                    //echo "${build_job.getBuildVariables().ERROR_MSG}"
                    env.build_job_number = "${build_job.number}"
                }
            }
        }
    }
    post {
        //always {
        //    script{
        //        try {
        //            copyArtifacts filter: "*.log", fingerprintArtifacts: true, projectName: "/SysAdmin/${env.APP_NAME}_deploy", selector: specific("${env.build_job_number}")
        //            archiveArtifacts artifacts: '*.log', fingerprint: true
        //        } catch (Exception e) {
        //            echo 'no files to archive'
        //        }
        //    }
        //}
        //failure{
        //    emailext attachmentsPattern: '**/*.log', body: 'View output of Build: ${BUILD_URL}', subject: 'BUILD: FAILED Job Name: ${JOB_NAME}', to: "${env.EMAIL}"
        //}
        //success{
        //    emailext attachmentsPattern: '**/*.log', body: 'View output of Build: ${BUILD_URL}', subject: 'BUILD: SUCCEEDED Job Name: ${JOB_NAME}', to: "${env.EMAIL}"
        //}
        cleanup {
            cleanWs()
        }
    }
}
