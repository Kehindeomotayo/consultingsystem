terraform {
  backend "s3" {
    bucket = "stage-etherstaff"
    key    = "terraform/backend"
    region = "eu-west-1"
  }
}