terraform {
  backend "s3" {
    bucket = "etherstaff-dev"
    key    = "dev/terraform.tfstate"
    region = "eu-west-1"
  }
}