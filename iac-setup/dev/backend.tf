terraform {
  backend "s3" {
    bucket = "dev-etherstaff"
    key    = "dev/terraform.tfstate"
    region = "eu-west-1"
  }
}