'use client';

import { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '@/types';

export default function AIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'مرحباً بك في RendeVou! أنا مساعدك الذكي. كيف يمكنني مساعدتك اليوم؟ يمكنني مساعدتك في:\n\n• اختيار الزيوت العطرية المناسبة\n• تقديم استشارات عطرية مخصصة\n• معلومات عن المنتجات\n• تصميم عطر خاص بك',
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('لافندر') || lowerMessage.includes('lavender')) {
      return 'زيت اللافندر من أفضل خياراتنا! يتميز بخصائصه المهدئة والمريحة. يساعد على:\n\n• تحسين جودة النوم\n• تقليل التوتر والقلق\n• تهدئة البشرة\n• خلق جو من الاسترخاء\n\nسعره 299 ريال. هل تريد معرفة المزيد عن منتجات اللافندر؟';
    }
    
    if (lowerMessage.includes('ورد') || lowerMessage.includes('rose')) {
      return 'زيت الورد الفاخر لدينا رائع! يتميز بـ:\n\n• رائحة رومانسية ساحرة\n• خصائص مضادة للشيخوخة\n• يرطب البشرة بعمق\n• يحسن المزاج\n\nسعره 399 ريال. هل تحب أن أقترح عليك منتجات مشابهة؟';
    }
    
    if (lowerMessage.includes('سعر') || lowerMessage.includes('price')) {
      return 'أسعارنا تتراوح بين:\n\n• 259-299 ريال للزيوت الأساسية\n• 349-449 ريال للزيوت الفاخرة\n• أسعار خاصة للتصاميم المخصصة\n\nجميع منتجاتنا طبيعية 100% وبجودة عالمية. أي نوع من الزيوت تبحث عنه؟';
    }
    
    if (lowerMessage.includes('استشارة') || lowerMessage.includes('نصيحة') || lowerMessage.includes('اقتراح')) {
      return 'سأكون سعيداً بتقديم استشارة مخصصة لك! أخبرني:\n\n• ما هو الغرض من استخدام الزيت؟ (استرخاء، طاقة، رومانسية)\n• هل لديك تفضيلات معينة للروائح؟\n• هل تبحث عن شيء للاستخدام اليومي أم للمناسبات الخاصة؟\n\nبناءً على إجاباتك، سأقترح عليك أفضل الخيارات!';
    }
    
    if (lowerMessage.includes('تصميم') || lowerMessage.includes('مخصص') || lowerMessage.includes('design')) {
      return 'خدمة التصميم المخصص لدينا رائعة! يمكنك:\n\n• اختيار الروائح المفضلة لديك\n• تحديد قوة العطر\n• إضافة لمسات شخصية\n• الحصول على استشارة من خبرائنا\n\nالعملية تستغرق 5-7 أيام. هل تريد البدء في تصميم عطرك الخاص؟';
    }
    
    if (lowerMessage.includes('توصيل') || lowerMessage.includes('شحن') || lowerMessage.includes('delivery')) {
      return 'خدمة التوصيل لدينا:\n\n• توصيل مجاني للطلبات فوق 500 ريال\n• التوصيل خلال 2-3 أيام عمل\n• تغليف فاخر مجاني\n• إمكانية التوصيل السريع (24 ساعة)\n\nنوصل لجميع مناطق المملكة. هل لديك أسئلة أخرى؟';
    }
    
    if (lowerMessage.includes('شكر') || lowerMessage.includes('thank')) {
      return 'العفو! يسعدني مساعدتك دائماً. لا تتردد في سؤالي عن أي شيء يتعلق بالزيوت العطرية. نحن هنا لخدمتك! 🌸';
    }
    
    return 'شكراً لسؤالك! يمكنني مساعدتك في:\n\n• معلومات عن منتجاتنا المختلفة\n• اقتراحات مخصصة حسب احتياجاتك\n• معلومات عن الأسعار والتوصيل\n• خدمة التصميم المخصص\n• استشارات عطرية متخصصة\n\nما الذي تود معرفته بالتحديد؟';
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAIResponse(input),
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-2xl shadow-xl border border-amber-100">
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white p-4 rounded-t-2xl">
        <h3 className="text-xl font-bold">المساعد الذكي - RendeVou</h3>
        <p className="text-sm text-amber-50">متاح على مدار الساعة</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-4 rounded-2xl ${
                message.role === 'user'
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              <p className="whitespace-pre-line">{message.content}</p>
              <span className="text-xs opacity-70 mt-2 block">
                {new Date(message.timestamp).toLocaleTimeString('ar-SA', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 p-4 rounded-2xl">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="اكتب رسالتك هنا..."
            className="flex-1 px-4 py-3 border-2 border-amber-200 rounded-full focus:border-amber-500 focus:outline-none"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full hover:from-amber-700 hover:to-orange-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            إرسال
          </button>
        </div>
      </div>
    </div>
  );
}
