import React from 'react';

// ==========================================
// 1. 联系方式配置 (Contact Information)
// ==========================================
export const CONTACT_INFO = {
  // WhatsApp 链接：您可以修改 text= 后面的内容来定制预设消息
  whatsapp: "https://wa.me/8612345678901?text=Hi%20Withyou%20Trip,%20I%20am%20interested%20in%20hotels%20for%20the%20April%20Canton%20Fair.",
  phone: "+86 20 8563 6365",
  email: "service@2CantonFair.com",
  address: "Room 1007, No.1068, Xingangdong Road, Haizhu District, Guangzhou, China",
  license: "L-GD-CJ12345"
};

// ==========================================
// 2. 图片配置 (Images Configuration)
// ==========================================
// 如何更换图片？
// 方法 A (推荐): 将图片上传到网络，将下方的 URL 替换为您自己的图片链接 (https://...)
// 方法 B (本地): 将图片文件(如 my_logo.png) 放入项目根目录，然后将下方链接改为文件名 "my_logo.png"
export const IMAGES = {
  // [Logo 图片]
  // 这里暂时留空 ("")。系统会自动显示红底白字的 "W" 图标，非常清晰专业。
  // 当您有了自己的 Logo 链接后，将 "" 替换为您的链接即可，例如: "https://example.com/logo.png"
  logo: "", 
  
  // [首屏大背景图]
  // 建议选用高清晰度的广交会展馆图或广州城市地标图。
  // 建议尺寸: 1920x1080px 或更高。
  heroBg: "https://images.unsplash.com/photo-1538428494232-9c0d8d3a50f6?q=80&w=2000&auto=format&fit=crop", 
  
  // [团队/关于我们图片]
  // 展示您的团队或服务场景，增加信任感。
  teamPhoto: "https://images.unsplash.com/photo-1559335687-1906a461d36d?q=80&w=2070&auto=format&fit=crop", 
};

// ==========================================
// 3. 备用图片 (Fallback Images)
// ==========================================
// 当上面的主图加载失败时（例如链接失效），系统会自动显示这里的图片
export const FALLBACK_IMAGES = {
  // 维基百科上的广交会展馆实景图
  heroBg: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Canton_Fair_Complex.jpg/2560px-Canton_Fair_Complex.jpg",
};

export const COLORS = {
  navy: '#041E42',
  green: '#25D366',
  red: '#EF4444',
};