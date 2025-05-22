# Production environment configuration
aws_region         = "us-west-2"
environment        = "prod"
project_name       = "myapp"
availability_zones = ["us-west-2a", "us-west-2b", "us-west-2c"]

# Database configuration
db_username = "prodadmin"
db_password = "prod-secure-password-789!"

# EC2 configuration
ec2_instance_type = "t3.medium"
ec2_key_name     = "myapp-prod-key"

# Application ports
frontend_port = 3000
backend_port  = 8000