# Staging environment configuration
aws_region         = "us-west-2"
environment        = "stage"
project_name       = "myapp"
availability_zones = ["us-west-2a", "us-west-2b", "us-west-2c"]

# Database configuration
db_username = "dbadmin"
db_password = "stage-password-456!"

# EC2 configuration
ec2_instance_type = "t3.small"
ec2_key_name     = "myapp-stage-key"

# Application ports
frontend_port = 3000
backend_port  = 8000