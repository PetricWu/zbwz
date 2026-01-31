// 专业的招标代理服务插图
export function TenderIllustration() {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* 背景圆形 */}
      <circle cx="200" cy="150" r="140" fill="#E8F4F8" opacity="0.5"/>
      <circle cx="200" cy="150" r="100" fill="#005EA5" opacity="0.1"/>

      {/* 文档图标 */}
      <rect x="100" y="60" width="80" height="100" rx="4" fill="#005EA5"/>
      <rect x="110" y="70" width="60" height="8" rx="2" fill="white" opacity="0.9"/>
      <rect x="110" y="85" width="60" height="8" rx="2" fill="white" opacity="0.7"/>
      <rect x="110" y="100" width="40" height="8" rx="2" fill="white" opacity="0.7"/>

      {/* 印章/公章 */}
      <circle cx="240" cy="120" r="30" stroke="#D32F2F" strokeWidth="3" fill="none"/>
      <path d="M220 115 L260 115" stroke="#D32F2F" strokeWidth="2"/>
      <text x="200" y="125" fill="#D32F2F" fontSize="12" fontWeight="bold">审核通过</text>

      {/* 钢笔/签字笔 */}
      <g transform="translate(280, 140) rotate(-30)">
        <rect x="0" y="0" width="8" height="60" rx="4" fill="#333"/>
        <polygon points="4,60 0,70 8,70" fill="#666"/>
        <rect x="0" y="0" width="8" height="15" rx="4" fill="#005EA5"/>
      </g>

      {/* 星星装饰 */}
      <path d="M150 200 L155 215 L170 215 L158 225 L163 240 L150 230 L137 240 L142 225 L130 215 L145 215 Z" fill="#FFD700" opacity="0.8"/>
      <path d="M280 180 L283 188 L291 188 L285 193 L287 201 L280 196 L273 201 L275 193 L269 188 L277 188 Z" fill="#FFD700" opacity="0.6"/>

      {/* 连接线 */}
      <path d="M180 160 Q220 140 260 120" stroke="#005EA5" strokeWidth="2" strokeDasharray="4,4" opacity="0.5"/>
    </svg>
  );
}

// 政府采购插图
export function GovernmentIllustration() {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="200" cy="150" r="140" fill="#E8F8F5" opacity="0.5"/>

      {/* 建筑物 */}
      <rect x="100" y="100" width="200" height="120" fill="#2E7D32"/>
      <rect x="120" y="120" width="30" height="40" fill="#81C784"/>
      <rect x="185" y="120" width="30" height="40" fill="#81C784"/>
      <rect x="250" y="120" width="30" height="40" fill="#81C784"/>
      
      {/* 国徽简化版 */}
      <circle cx="200" cy="80" r="25" fill="#FFD700"/>
      <path d="M200 60 L205 75 L220 75 L208 85 L213 100 L200 90 L187 100 L192 85 L180 75 L195 75 Z" fill="#B71C1C"/>

      {/* 旗帜 */}
      <path d="M80 80 L80 180 L90 175 L90 75 Z" fill="#C62828"/>
      <path d="M90 85 L140 95 L140 115 L90 105 Z" fill="#FFD700"/>

      {/* 星星 */}
      <path d="M160 240 L165 255 L180 255 L168 265 L173 280 L160 270 L147 280 L152 265 L140 255 L155 255 Z" fill="#FFD700" opacity="0.7"/>
      <path d="M250 240 L255 255 L270 255 L258 265 L263 280 L250 270 L237 280 L242 265 L230 255 L245 255 Z" fill="#FFD700" opacity="0.7"/>
    </svg>
  );
}

// 工程建设插图
export function ConstructionIllustration() {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="200" cy="150" r="140" fill="#FFF3E0" opacity="0.5"/>

      {/* 塔吊 */}
      <rect x="250" y="80" width="8" height="150" fill="#FF9800"/>
      <rect x="240" y="75" width="100" height="6" fill="#FF9800"/>
      <line x1="250" y1="90" x2="330" y2="150" stroke="#FF9800" strokeWidth="4"/>
      <rect x="325" y="145" width="12" height="20" fill="#E65100"/>

      {/* 建筑物 */}
      <rect x="100" y="150" width="100" height="80" fill="#5D4037"/>
      <rect x="110" y="160" width="20" height="20" fill="#81C784"/>
      <rect x="140" y="160" width="20" height="20" fill="#81C784"/>
      <rect x="170" y="160" width="20" height="20" fill="#81C784"/>
      <rect x="110" y="190" width="20" height="20" fill="#81C784"/>
      <rect x="140" y="190" width="20" height="20" fill="#81C784"/>
      <rect x="170" y="190" width="20" height="20" fill="#81C784"/>

      {/* 安全帽 */}
      <ellipse cx="80" cy="200" rx="20" ry="8" fill="#FFEB3B"/>
      <path d="M60 200 Q80 180 100 200" fill="#FFEB3B"/>
      <rect x="78" y="180" width="4" height="20" fill="#F57F17"/>

      {/* 工具 */}
      <rect x="60" y="220" width="40" height="8" rx="2" fill="#757575"/>
      <path d="M80 220 L80 250 L100 250 L100 220" fill="#9E9E9E"/>

      {/* 装饰线条 */}
      <path d="M50 280 L350 280" stroke="#FF9800" strokeWidth="3" strokeDasharray="10,5" opacity="0.6"/>
    </svg>
  );
}

// 服务支持插图
export function SupportIllustration() {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="200" cy="150" r="140" fill="#F3E5F5" opacity="0.5"/>

      {/* 电脑屏幕 */}
      <rect x="100" y="80" width="200" height="120" rx="8" fill="#7B1FA2"/>
      <rect x="110" y="90" width="180" height="100" fill="#1A237E"/>
      
      {/* 屏幕内容 */}
      <rect x="125" y="110" width="80" height="60" rx="4" fill="#E1BEE7"/>
      <rect x="220" y="110" width="60" height="20" rx="2" fill="#CE93D8"/>
      <rect x="220" y="140" width="60" height="10" rx="2" fill="#CE93D8" opacity="0.7"/>
      <rect x="220" y="155" width="40" height="10" rx="2" fill="#CE93D8" opacity="0.7"/>

      {/* 底座 */}
      <rect x="180" y="200" width="40" height="20" fill="#7B1FA2"/>
      <rect x="160" y="220" width="80" height="8" rx="4" fill="#7B1FA2"/>

      {/* 人物/客户服务 */}
      <circle cx="300" cy="120" r="20" fill="#9C27B0"/>
      <ellipse cx="300" cy="170" rx="30" ry="25" fill="#9C27B0"/>
      
      {/* 对话气泡 */}
      <ellipse cx="260" cy="100" rx="35" ry="20" fill="#E1BEE7"/>
      <path d="M280 115 L290 130 L275 125 Z" fill="#E1BEE7"/>
      <text x="245" y="105" fill="#4A148C" fontSize="10">您好！</text>

      {/* 装饰圆点 */}
      <circle cx="80" cy="200" r="5" fill="#E1BEE7"/>
      <circle cx="100" cy="180" r="3" fill="#E1BEE7"/>
      <circle cx="120" cy="210" r="4" fill="#E1BEE7"/>
    </svg>
  );
}

// 数据统计插图
export function AnalyticsIllustration() {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="200" cy="150" r="140" fill="#E3F2FD" opacity="0.5"/>

      {/* 图表框架 */}
      <rect x="100" y="100" width="200" height="120" rx="4" fill="#1565C0" opacity="0.1"/>

      {/* 柱状图 */}
      <rect x="120" y="140" width="30" height="60" fill="#1976D2"/>
      <rect x="170" y="120" width="30" height="80" fill="#42A5F5"/>
      <rect x="220" y="160" width="30" height="40" fill="#64B5F6"/>
      <rect x="270" y="110" width="30" height="90" fill="#90CAF9"/>

      {/* 趋势线 */}
      <path d="M120 140 Q160 100 200 130 T280 100" stroke="#FF5722" strokeWidth="3" fill="none"/>
      <circle cx="120" cy="140" r="5" fill="#FF5722"/>
      <circle cx="200" cy="130" r="5" fill="#FF5722"/>
      <circle cx="280" cy="100" r="5" fill="#FF5722"/>

      {/* 百分比标签 */}
      <text x="130" y="215" fill="#1565C0" fontSize="12" fontWeight="bold">60%</text>
      <text x="180" y="215" fill="#1565C0" fontSize="12" fontWeight="bold">80%</text>
      <text x="230" y="215" fill="#1565C0" fontSize="12" fontWeight="bold">40%</text>
      <text x="280" y="215" fill="#1565C0" fontSize="12" fontWeight="bold">90%</text>

      {/* 箭头向上 */}
      <path d="M330 90 L340 70 L350 90" fill="#4CAF50"/>
      <rect x="338" y="70" width="4" height="30" fill="#4CAF50"/>
    </svg>
  );
}
