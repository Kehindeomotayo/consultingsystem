terraform {
  backend "s3" {
    bucket = "prod-etherstaff"
    key    = "terraform/backend"
    region = "eu-west-1"
  }
}