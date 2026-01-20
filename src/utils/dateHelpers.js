// 날짜를 YYYY-MM-DD 형식으로 변환
export const formatDate = (date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// 오늘 날짜 가져오기
export const getToday = () => {
  return formatDate(new Date());
};

// 이번주의 시작일과 종료일 가져오기
export const getThisWeek = () => {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0(일) ~ 6(토)
  
  // 이번주 월요일
  const monday = new Date(today);
  monday.setDate(today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1));
  
  // 이번주 일요일
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  
  return {
    start: formatDate(monday),
    end: formatDate(sunday)
  };
};

// 날짜가 오늘인지 확인
export const isToday = (dateString) => {
  if (!dateString) return false;
  return dateString === getToday();
};

// 날짜가 이번주인지 확인
export const isThisWeek = (dateString) => {
  if (!dateString) return false;
  const { start, end } = getThisWeek();
  return dateString >= start && dateString <= end;
};

// 날짜가 나중에(다음주 이후)인지 확인
export const isLater = (dateString) => {
  if (!dateString) return true; // 날짜가 없으면 '나중에'로 분류
  const { end } = getThisWeek();
  return dateString > end;
};

// 날짜가 과거인지 확인
export const isPast = (dateString) => {
  if (!dateString) return false;
  return dateString < getToday();
};

// 날짜를 표시 형식으로 변환
export const formatDisplayDate = (dateString, timeString) => {
  if (!dateString) return '날짜 없음';
  
  const date = new Date(dateString);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
  const weekday = weekdays[date.getDay()];
  
  let result = `${month}월 ${day}일 (${weekday})`;
  
  if (timeString) {
    result += ` ${timeString}`;
  }
  
  return result;
};
