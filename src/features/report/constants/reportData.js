/**
 * Report Module — Mock Data
 * Represents a complete AI-generated AWS Well-Architected review.
 * Future API: replace MOCK_REPORT with GET /reviews/{reviewId} response.
 */

export const PRIORITY_CONFIG = {
  CRITICAL: { label: 'Critical', color: 'error', order: 0 },
  HIGH: { label: 'High', color: 'warning', order: 1 },
  MEDIUM: { label: 'Medium', color: 'info', order: 2 },
  LOW: { label: 'Low', color: 'default', order: 3 },
};

export const PILLAR_COLORS = {
  'Operational Excellence': 'primary',
  'Security': 'error',
  'Reliability': 'info',
  'Performance Efficiency': 'success',
  'Cost Optimization': 'warning',
  'Sustainability': 'secondary',
};

export const getMockReport = (language = 'en') => {
  const isVi = language === 'vi';
  
  return {
    meta: {
      reviewId: 'REV-2048',
      architectureName: 'E-commerce Microservices Platform',
      fileName: 'ecommerce-arch-v3.png',
      reviewDate: '2026-06-25T14:30:00Z',
      generatedDate: '2026-06-25T14:35:12Z',
      reportVersion: 'v1.0.0',
      overallStatus: 'COMPLETED',
      riskLevel: 'MEDIUM',
      reviewDurationSeconds: 312,
      architectureDescription: isVi
        ? 'Nền tảng thương mại điện tử microservices lưu trữ trên AWS sử dụng serverless, cơ sở dữ liệu được quản lý và frontend phân phối qua CDN.'
        : 'A microservices e-commerce platform hosted on AWS using serverless functions, managed databases, and a CDN-accelerated frontend.',
      detectedServicesCount: 11,
      estimatedComplexity: isVi ? 'Cao' : 'High',
    },

    overallScore: 92,

    aiSummary: {
      assessment: isVi
        ? 'Nền tảng E-commerce Microservices Platform thể hiện kiến trúc cloud-native tốt với việc sử dụng hiệu quả các dịch vụ được quản lý của AWS. Thiết kế cho thấy mức độ trưởng thành về bảo mật và độ tin cậy. Các điểm cần cải thiện chính gồm quản trị thẻ chi phí và chỉ số về tính bền vững.'
        : 'The E-commerce Microservices Platform demonstrates a strong cloud-native architecture with excellent use of AWS managed services. The design shows maturity in security and reliability practices. Key areas for improvement are cost tagging governance and sustainability metrics.',
      strengths: isVi ? [
        'Các microservice được phân tách rõ ràng bằng Lambda và API Gateway',
        'Lưu trữ dữ liệu tốt với DynamoDB và chính sách vòng đời S3',
        'Tự động điều phối bằng Step Functions giúp giảm tải vận hành',
      ] : [
        'Well-segmented microservices using Lambda and API Gateway',
        'Strong data persistence with DynamoDB and S3 lifecycle policies',
        'Automated orchestration via Step Functions reduces operational overhead',
      ],
      weaknesses: isVi ? [
        'Phần lớn tài nguyên chưa có thẻ phân bổ chi phí rõ ràng',
        'Một số Lambda quan trọng chưa có cảnh báo CloudWatch',
        'Chưa sử dụng Bedrock prompt caching, có thể làm tăng chi phí suy luận',
      ] : [
        'No explicit cost allocation tags on most resources',
        'CloudWatch alarms missing for several critical Lambda functions',
        'Bedrock prompt caching not utilized, leading to higher inference costs',
      ],
      topImprovements: isVi ? [
        'Kích hoạt thẻ phân bổ chi phí trên toàn bộ tài nguyên AWS',
        'Bổ sung cảnh báo tổng hợp CloudWatch để theo dõi toàn diện',
        'Triển khai lớp bộ nhớ đệm (ElastiCache) trước DynamoDB cho các truy vấn nóng',
      ] : [
        'Enable AWS Cost Allocation Tags across all resources',
        'Add CloudWatch composite alarms for end-to-end visibility',
        'Implement caching layer (ElastiCache) in front of DynamoDB for hot reads',
      ],
      estimatedImprovementImpact: isVi 
        ? 'Áp dụng các khuyến nghị ưu tiên Cao có thể tăng điểm số thêm +6.'
        : 'Implementing all High priority recommendations could improve score by +6 points.',
    },

  detectedServices: [
    { id: 'cloudfront', name: 'CloudFront', role: isVi ? 'CDN toàn cầu và kết thúc TLS' : 'Global CDN and TLS termination', status: 'DETECTED' },
    { id: 's3', name: 'Amazon S3', role: isVi ? 'Lưu trữ giao diện tĩnh và báo cáo' : 'Static asset hosting and report storage', status: 'DETECTED' },
    { id: 'apigw', name: 'API Gateway', role: isVi ? 'Điểm truy cập REST API cho các dịch vụ' : 'REST API entry point for all services', status: 'DETECTED' },
    { id: 'lambda', name: 'AWS Lambda', role: isVi ? 'Xử lý serverless cho logic nghiệp vụ' : 'Serverless compute for all business logic', status: 'DETECTED' },
    { id: 'eventbridge', name: 'EventBridge', role: isVi ? 'Định tuyến sự kiện giữa các dịch vụ tách rời' : 'Event routing between decoupled services', status: 'DETECTED' },
    { id: 'stepfunctions', name: 'Step Functions', role: isVi ? 'Điều phối quy trình đánh giá' : 'Workflow orchestration for review pipeline', status: 'DETECTED' },
    { id: 'bedrock', name: 'Amazon Bedrock', role: isVi ? 'Mô hình nền tảng cho phân tích kiến trúc bằng AI' : 'Foundation model for AI architecture analysis', status: 'DETECTED' },
    { id: 'dynamodb', name: 'DynamoDB', role: isVi ? 'Lưu trữ NoSQL cho metadata đánh giá' : 'NoSQL persistence for review metadata', status: 'DETECTED' },
    { id: 'sns', name: 'Amazon SNS', role: isVi ? 'Gửi thông báo và cảnh báo email' : 'Push notifications and email alerts', status: 'DETECTED' },
    { id: 'cloudwatch', name: 'CloudWatch', role: isVi ? 'Giám sát và chỉ số vận hành' : 'Observability and operational metrics', status: 'DETECTED' },
    { id: 'iam', name: 'IAM', role: isVi ? 'Kiểm soát truy cập chi tiết cho các dịch vụ' : 'Fine-grained access control for all services', status: 'DETECTED' },
  ],

  pillars: [
    {
      id: 'operational-excellence',
      name: isVi ? 'Vận hành xuất sắc' : 'Operational Excellence',
      score: 88,
      status: 'GOOD',
      strengths: isVi ? [
        'Pipeline CI/CD được tích hợp với CodePipeline',
        'Hạ tầng dưới dạng mã sử dụng SAM templates',
        'Ghi log tập trung với CloudWatch Logs Insights',
      ] : [
        'CI/CD pipeline integrated with CodePipeline',
        'Infrastructure as Code using SAM templates',
        'Centralized logging with CloudWatch Logs Insights',
      ],
      weaknesses: isVi ? [
        'Chưa có runbook cho các tình huống lỗi',
        'Thiếu CloudWatch composite alarms',
      ] : [
        'No runbooks documented for failure scenarios',
        'Missing CloudWatch composite alarms',
      ],
      recommendations: isVi ? [
        'Tạo runbook cho từng tình huống lỗi của Lambda',
        'Thiết lập CloudWatch composite alarms để giám sát SLA toàn trình',
      ] : [
        'Create runbooks for each Lambda failure mode',
        'Set up CloudWatch composite alarms for end-to-end SLA monitoring',
      ],
    },
    {
      id: 'security',
      name: isVi ? 'Bảo mật' : 'Security',
      score: 95,
      status: 'EXCELLENT',
      strengths: isVi ? [
        'IAM least privilege cho tất cả Lambda roles',
        'Mã hóa dữ liệu khi lưu trữ bằng các key được quản lý của KMS',
        'VPC có private subnets và security groups',
      ] : [
        'IAM least-privilege policies enforced on all Lambda roles',
        'All data encrypted at rest with KMS managed keys',
        'VPC with private subnets and security groups',
      ],
      weaknesses: isVi ? [
        'Chưa bật API Gateway WAF rules',
        'S3 bucket versioning bị vô hiệu hóa trên input bucket',
      ] : [
        'API Gateway WAF rules not enabled',
        'S3 bucket versioning disabled on input bucket',
      ],
      recommendations: isVi ? [
        'Bật AWS WAF trên API Gateway để chống lại DDoS và injection protection',
        'Bật S3 versioning và object lock trên input bucket',
      ] : [
        'Enable AWS WAF on API Gateway for DDoS and injection protection',
        'Enable S3 versioning and object lock on input bucket',
      ],
    },
    {
      id: 'reliability',
      name: isVi ? 'Độ tin cậy' : 'Reliability',
      score: 90,
      status: 'EXCELLENT',
      strengths: isVi ? [
        'Step Functions bao gồm logic retry và xử lý lỗi',
        'DynamoDB sử dụng capacity on-demand để tự động scale',
        'Mặc định triển khai Multi-AZ Lambda',
      ] : [
        'Step Functions includes retry logic and error catching',
        'DynamoDB uses on-demand capacity for automatic scaling',
        'Multi-AZ Lambda deployment by default',
      ],
      weaknesses: isVi ? [
        'Chưa cấu hình dead-letter queue cho các EventBridge rules',
        'Không có circuit breaker pattern cho các API call bên ngoài',
      ] : [
        'No dead-letter queue configured for EventBridge rules',
        'No circuit breaker pattern on external API calls',
      ],
      recommendations: isVi ? [
        'Cấu hình DLQ trên tất cả EventBridge rules và Lambda async invocations',
        'Triển khai exponential backoff trên tất cả các tích hợp API bên thứ ba',
      ] : [
        'Configure DLQ on all EventBridge rules and Lambda async invocations',
        'Implement exponential backoff on all third-party API integrations',
      ],
    },
    {
      id: 'performance-efficiency',
      name: isVi ? 'Hiệu quả hiệu năng' : 'Performance Efficiency',
      score: 85,
      status: 'GOOD',
      strengths: isVi ? [
        'CloudFront caching giảm khoảng 70% tải origin',
        'Lambda provisioned concurrency được cấu hình cho critical paths',
        'Các query pattern của DynamoDB được tối ưu với GSIs',
      ] : [
        'CloudFront caching reduces origin load by ~70%',
        'Lambda provisioned concurrency set for critical paths',
        'DynamoDB query patterns optimized with GSIs',
      ],
      weaknesses: isVi ? [
        'Không có lớp caching đứng trước DynamoDB cho các mục hot-read',
        'Chưa cấu hình Bedrock prompt caching',
      ] : [
        'No caching layer in front of DynamoDB for hot-read items',
        'Bedrock prompt caching not configured',
      ],
      recommendations: isVi ? [
        'Bổ sung ElastiCache cho Redis đứng trước DynamoDB cho các read workloads',
        'Bật Bedrock prompt caching để giảm độ trễ và chi phí suy luận',
      ] : [
        'Add ElastiCache for Redis in front of DynamoDB for hot read workloads',
        'Enable Bedrock prompt caching to reduce inference latency and cost',
      ],
    },
    {
      id: 'cost-optimization',
      name: isVi ? 'Tối ưu chi phí' : 'Cost Optimization',
      score: 78,
      status: 'GOOD',
      strengths: isVi ? [
        'Kiến trúc Serverless giảm chi phí tài nguyên rảnh',
        'Các S3 lifecycle policies đưa báo cáo cũ vào Glacier',
        'DynamoDB on-demand tránh tình trạng cấp phát thừa',
      ] : [
        'Serverless architecture minimizes idle resource costs',
        'S3 lifecycle policies archive old reports to Glacier',
        'DynamoDB on-demand avoids over-provisioning',
      ],
      weaknesses: isVi ? [
        'Không có cost allocation tags trên hầu hết các tài nguyên',
        'Bộ nhớ Lambda chưa được cấu hình với AWS Lambda Power Tuning',
        'Chưa cấu hình thời gian giữ CloudWatch log — log phình to không ngừng',
      ] : [
        'No cost allocation tags on most resources',
        'Lambda memory sizes not tuned with AWS Lambda Power Tuning',
        'CloudWatch log retention not configured — logs grow indefinitely',
      ],
      recommendations: isVi ? [
        'Triển khai AWS resource tagging strategy cho chi phí',
        'Chạy Lambda Power Tuning trên tất cả các function để cấp phát dung lượng tối ưu',
        'Cài đặt thời gian giữ CloudWatch log group là 30 ngày cho các log không phải compliance',
      ] : [
        'Implement AWS resource tagging strategy for cost attribution',
        'Run Lambda Power Tuning on all functions to right-size memory',
        'Set CloudWatch log group retention to 30 days for non-compliance logs',
      ],
    },
    {
      id: 'sustainability',
      name: isVi ? 'Tính bền vững' : 'Sustainability',
      score: 80,
      status: 'GOOD',
      strengths: isVi ? [
        'Kiến trúc Serverless scale xuống zero khi không sử dụng',
        'Các managed services giảm gánh nặng vận hành infrastructure',
      ] : [
        'Serverless architecture scales to zero when idle',
        'Managed services reduce infrastructure operational overhead',
      ],
      weaknesses: isVi ? [
        'Không có chỉ số sustainability được giám sát trong CloudWatch',
        'Lựa chọn region không được ghi tài liệu so với AWS sustainability goals',
      ] : [
        'No sustainability metrics tracked in CloudWatch',
        'Region selection not documented against AWS sustainability goals',
      ],
      recommendations: isVi ? [
        'Bật AWS Customer Carbon Footprint Tool để đo lường khí thải',
        'Ghi chú lý do lựa chọn Region đồng nhất với mục tiêu năng lượng',
      ] : [
        'Enable AWS Customer Carbon Footprint Tool for emissions tracking',
        'Document region selection rationale aligned with renewable energy goals',
      ],
    },
  ],

  recommendations: [
    {
      id: 'R01',
      priority: 'HIGH',
      title: isVi ? 'Bật AWS WAF cho API Gateway' : 'Enable AWS WAF on API Gateway',
      description: isVi ? 'API Gateway endpoint đang mở mà chưa có WAF, khiến hệ thống dễ bị SQL injection, XSS và DDoS attacks.' : 'The API Gateway endpoint is exposed without WAF, leaving it vulnerable to SQL injection, XSS, and DDoS attacks.',
      affectedService: 'API Gateway',
      expectedImpact: isVi ? 'Giảm các hướng tấn công web phổ biến và cải thiện điểm trụ cột Bảo mật thêm +3.' : 'Eliminates common web attack vectors; improves Security pillar score by +3.',
      category: isVi ? 'Bảo mật' : 'Security',
      status: isVi ? 'MỞ' : 'OPEN',
    },
    {
      id: 'R02',
      priority: 'HIGH',
      title: isVi ? 'Cấu hình DLQ cho EventBridge Rules' : 'Configure DLQ on EventBridge Rules',
      description: isVi ? 'Các EventBridge events thất bại có thể bị bỏ qua âm thầm. Dead-letter queue giúp ghi nhận sự kiện lỗi để xử lý lại.' : 'Failed EventBridge events are silently dropped. A dead-letter queue ensures failed events are captured for retry.',
      affectedService: 'EventBridge',
      expectedImpact: isVi ? 'Ngăn mất dữ liệu âm thầm và cải thiện điểm trụ cột Độ tin cậy thêm +2.' : 'Prevents silent data loss; improves Reliability pillar score by +2.',
      category: isVi ? 'Độ tin cậy' : 'Reliability',
      status: isVi ? 'MỞ' : 'OPEN',
    },
    {
      id: 'R03',
      priority: 'HIGH',
      title: isVi ? 'Triển khai AWS Cost Allocation Tags' : 'Implement AWS Cost Allocation Tags',
      description: isVi ? 'Nếu không có tag, rất khó phân bổ chi phí theo nhóm, tính năng hoặc môi trường cụ thể.' : 'Without tags, it is impossible to attribute costs to specific teams, features, or environments.',
      affectedService: isVi ? 'Tất cả tài nguyên' : 'All Resources',
      expectedImpact: isVi ? 'Hỗ trợ quản trị chi phí và cải thiện điểm Tối ưu chi phí thêm +4.' : 'Enables cost governance; improves Cost Optimization score by +4.',
      category: isVi ? 'Tối ưu chi phí' : 'Cost Optimization',
      status: isVi ? 'MỞ' : 'OPEN',
    },
    {
      id: 'R04',
      priority: 'MEDIUM',
      title: isVi ? 'Thêm ElastiCache cho các lượt đọc nóng trên DynamoDB' : 'Add ElastiCache for Hot DynamoDB Reads',
      description: isVi ? 'Các lượt đọc tần suất cao trên dữ liệu phổ biến có thể tạo hot partition trong DynamoDB. Redis cache giúp giảm vấn đề này.' : 'High-frequency read operations on popular items create DynamoDB hot partitions. A Redis cache mitigates this.',
      affectedService: 'DynamoDB',
      expectedImpact: isVi ? 'Giảm khoảng 30% chi phí DynamoDB và cải thiện ~60% độ trễ p99.' : 'Reduces DynamoDB costs by ~30% and improves p99 latency by ~60%.',
      category: isVi ? 'Hiệu quả hiệu năng' : 'Performance Efficiency',
      status: isVi ? 'MỞ' : 'OPEN',
    },
    {
      id: 'R05',
      priority: 'MEDIUM',
      title: isVi ? 'Cấu hình thời gian lưu CloudWatch logs' : 'Set CloudWatch Log Retention',
      description: isVi ? 'Log groups không có chính sách giữ lại sẽ tích lũy vô hạn, làm tăng chi phí lưu trữ.' : 'Log groups with no retention policy accumulate indefinitely, increasing storage costs.',
      affectedService: 'CloudWatch',
      expectedImpact: isVi ? 'Giảm chi phí lưu trữ CloudWatch; cải thiện Tối ưu chi phí.' : 'Reduces CloudWatch storage costs; improves Cost Optimization.',
      category: isVi ? 'Tối ưu chi phí' : 'Cost Optimization',
      status: isVi ? 'MỞ' : 'OPEN',
    },
    {
      id: 'R06',
      priority: 'LOW',
      title: isVi ? 'Bật Bedrock Prompt Caching' : 'Enable Bedrock Prompt Caching',
      description: isVi ? 'Các câu lệnh giống nhau lặp lại gửi tới Bedrock không được cache, dẫn đến tốn token và độ trễ.' : 'Repeated identical prompts to Bedrock are not cached, leading to unnecessary token consumption and latency.',
      affectedService: 'Amazon Bedrock',
      expectedImpact: isVi ? 'Giảm ~15% chi phí suy luận cho các mẫu phân tích lặp lại.' : 'Reduces inference cost by ~15% for repeat analysis patterns.',
      category: isVi ? 'Hiệu quả hiệu năng' : 'Performance Efficiency',
      status: isVi ? 'MỞ' : 'OPEN',
    },
  ],

  risks: {
    high: isVi ? ['API Gateway chưa bật WAF — có nguy cơ bị tấn công web'] : ['API Gateway WAF not enabled — exposed to web attacks'],
    medium: isVi ? ['EventBridge chưa có DLQ — có nguy cơ mất sự kiện âm thầm', 'Thiếu cost tags — hạn chế khả năng quan sát chi phí'] : ['No DLQ on EventBridge — risk of silent event loss', 'Missing cost tags — limited cost visibility'],
    low: isVi ? ['Chưa cấu hình thời gian lưu CloudWatch logs', 'Chưa bật Bedrock caching'] : ['CloudWatch log retention unconfigured', 'Bedrock caching not enabled'],
  },

  bestPractices: {
    implemented: isVi ? [
      'IAM least privilege cho tất cả Lambda roles',
      'Mã hóa dữ liệu khi lưu trữ và khi truyền tải (KMS + TLS)',
      'Cơ chế retry và xử lý lỗi bằng Step Functions',
      'Chính sách vòng đời S3 để quản lý chi phí',
      'CloudFront caching để tối ưu hiệu năng toàn cầu',
      'Chế độ dung lượng on-demand của DynamoDB',
    ] : [
      'IAM least-privilege across all Lambda roles',
      'Data encryption at rest and in transit (KMS + TLS)',
      'Step Functions retry and error handling',
      'S3 lifecycle policies for cost management',
      'CloudFront caching for global performance',
      'DynamoDB on-demand capacity mode',
    ],
    missing: isVi ? [
      'AWS WAF cho API Gateway',
      'Dead-letter queues cho các lời gọi bất đồng bộ',
      'Thẻ phân bổ chi phí tài nguyên',
      'CloudWatch composite alarms',
      'Lambda Power Tuning để chọn cấu hình phù hợp',
    ] : [
      'AWS WAF on API Gateway',
      'Dead-letter queues for async invocations',
      'Resource cost allocation tags',
      'CloudWatch composite alarms',
      'Lambda Power Tuning for right-sizing',
    ],
    awsRecommendations: isVi ? [
      'Theo dõi phát hiện từ AWS Security Hub để duy trì tuân thủ',
      'Sử dụng AWS Compute Optimizer cho khuyến nghị Lambda và EC2',
      'Bật AWS Config để theo dõi tuân thủ tài nguyên liên tục',
    ] : [
      'Follow AWS Security Hub findings for ongoing compliance',
      'Use AWS Compute Optimizer for Lambda and EC2 recommendations',
      'Enable AWS Config for continuous resource compliance tracking',
    ],
  },
  };
};
