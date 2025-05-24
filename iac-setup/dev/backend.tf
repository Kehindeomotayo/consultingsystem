terraform {
  backend "s3" {
    bucket = "dev-etherstaff"
    key    = "terraform/backend"
    region = "eu-west-1"
  }
}