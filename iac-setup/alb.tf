resource "aws_lb" "etherstaff-alb" {
  name               = "${var.project_name}-${var.environment}-alb"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [aws_security_group.alb.id]
  subnets            = aws_subnet.public[*].id

  enable_deletion_protection = false

  tags = {
    Name = "${var.project_name}-${var.environment}-alb"
  }
}

resource "aws_lb_target_group" "frontend" {
  name        = "${var.project_name}-${var.environment}-frontend-tg"
  port        = var.frontend_port
  protocol    = "HTTP"
  vpc_id      = aws_vpc.etherstaff.id
  target_type = "ip"

  health_check {
    enabled             = true
    healthy_threshold   = 2
    interval            = 30
    matcher             = "200"
    path                = "/"
    port                = "traffic-port"
    protocol            = "HTTP"
    timeout             = 5
    unhealthy_threshold = 2
  }

  tags = {
    Name = "${var.project_name}-${var.environment}-frontend-tg"
  }
}

resource "aws_lb_listener" "http" {
  load_balancer_arn = aws_lb.etherstaff-alb.arn
  port              = 80
  protocol          = "HTTP"

  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.frontend.arn
  }
}

resource "aws_lb_target_group" "backend" {
  name        = "${var.project_name}-${var.environment}-backend-tg"
  port        = var.backend_port
  protocol    = "HTTP"
  vpc_id      = aws_vpc.etherstaff.id
  target_type = "ip"

  health_check {
    enabled             = true
    healthy_threshold   = 2
    interval            = 30
    matcher             = "200"
    path                = "/health"
    port                = "traffic-port"
    protocol            = "HTTP"
    timeout             = 5
    unhealthy_threshold = 2
  }

  tags = {
    Name = "${var.project_name}-${var.environment}-backend-tg"
  }
}

resource "aws_lb_listener_rule" "backend" {
  listener_arn = aws_lb_listener.http.arn
  priority     = 100

  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.backend.arn
  }

  condition {
    path_pattern {
      values = ["/api/*"]
    }
  }

  tags = {
    Name = "${var.project_name}-${var.environment}-backend-rule"
  }
}


# data "aws_acm_certificate" "existing" {
#   domain      = "medbridgeafrik.com" 
#   statuses    = ["ISSUED"]
#   most_recent = true
# }

# data "aws_route53_zone" "selected" {
#   name         = "medbridgeafrik.com" 
#   private_zone = false
# }

# resource "aws_lb" "etherstaff-alb" {
#   name               = "${var.project_name}-${var.environment}-alb"
#   internal           = false
#   load_balancer_type = "application"
#   security_groups    = [aws_security_group.alb.id]
#   subnets            = aws_subnet.public[*].id

#   enable_deletion_protection = false

#   tags = {
#     Name = "${var.project_name}-${var.environment}-alb"
#   }
# }

# resource "aws_lb_target_group" "frontend" {
#   name        = "${var.project_name}-${var.environment}-frontend-tg"
#   port        = var.frontend_port
#   protocol    = "HTTP"
#   vpc_id      = aws_vpc.etherstaff.id
#   target_type = "ip"

#   health_check {
#     enabled             = true
#     healthy_threshold   = 2
#     interval            = 30
#     matcher             = "200"
#     path                = "/"
#     port                = "traffic-port"
#     protocol            = "HTTP"
#     timeout             = 5
#     unhealthy_threshold = 2
#   }

#   tags = {
#     Name = "${var.project_name}-${var.environment}-frontend-tg"
#   }
# }

# resource "aws_route53_record" "main" {
#   zone_id = data.aws_route53_zone.selected.zone_id
#   name    = "medbridgeafrik.com"
#   type    = "A"

#   alias {
#     name                   = aws_lb.etherstaff-alb.dns_name
#     zone_id                = aws_lb.etherstaff-alb.zone_id
#     evaluate_target_health = true
#   }
# }

# resource "aws_route53_record" "www" {
#   zone_id = data.aws_route53_zone.selected.zone_id
#   name    = "www.medbridgeafrik.com"
#   type    = "A"

#   alias {
#     name                   = aws_lb.etherstaff-alb.dns_name
#     zone_id                = aws_lb.etherstaff-alb.zone_id
#     evaluate_target_health = true
#   }
# }

# resource "aws_lb_listener" "http" {
#   load_balancer_arn = aws_lb.etherstaff-alb.arn
#   port              = 80
#   protocol          = "HTTP"

#   default_action {
#     type = "redirect"

#     redirect {
#       port        = "443"
#       protocol    = "HTTPS"
#       status_code = "HTTP_301"
#     }
#   }
# }

# resource "aws_lb_listener" "https" {
#   load_balancer_arn = aws_lb.etherstaff-alb.arn
#   port              = 443
#   protocol          = "HTTPS"
#   ssl_policy        = "ELBSecurityPolicy-2016-08"
#   certificate_arn   = data.aws_acm_certificate.existing.arn

#   default_action {
#     type             = "forward"
#     target_group_arn = aws_lb_target_group.frontend.arn
#   }
# }

# resource "aws_lb_target_group" "backend" {
#   name        = "${var.project_name}-${var.environment}-backend-tg"
#   port        = var.backend_port
#   protocol    = "HTTP"
#   vpc_id      = aws_vpc.etherstaff.id
#   target_type = "ip"

#   health_check {
#     enabled             = true
#     healthy_threshold   = 2
#     interval            = 30
#     matcher             = "200"
#     path                = "/health"
#     port                = "traffic-port"
#     protocol            = "HTTP"
#     timeout             = 5
#     unhealthy_threshold = 2
#   }

#   tags = {
#     Name        = "${var.project_name}-${var.environment}-backend-tg"
#   }
# }

# resource "aws_lb_listener_rule" "backend" {
#   listener_arn = aws_lb_listener.https.arn
#   priority     = 100

#   action {
#     type             = "forward"
#     target_group_arn = aws_lb_target_group.backend.arn
#   }

#   condition {
#     path_pattern {
#       values = ["/api/*"]
#     }
#   }

#   tags = {
#     Name        = "${var.project_name}-${var.environment}-backend-rule"
#   }
# }