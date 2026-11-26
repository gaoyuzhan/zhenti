// 2026-11-26: user-confirmed CS408 review scope. Original question IDs are resolved against the existing bank.
// Uncertain and guessed-correct choices stay distinguishable from confirmed mistakes.
export type Review408Entry = { year: number; question: number; status: string; note?: string; code?: boolean };
export const review408Entries: readonly Review408Entry[] = [
  {
    "year": 2009,
    "question": 5,
    "status": "错题"
  },
  {
    "year": 2009,
    "question": 6,
    "status": "错题"
  },
  {
    "year": 2009,
    "question": 10,
    "status": "错题"
  },
  {
    "year": 2009,
    "question": 11,
    "status": "错题"
  },
  {
    "year": 2009,
    "question": 16,
    "status": "错题"
  },
  {
    "year": 2009,
    "question": 17,
    "status": "错题"
  },
  {
    "year": 2009,
    "question": 20,
    "status": "错题"
  },
  {
    "year": 2009,
    "question": 31,
    "status": "模糊",
    "note": "知识点模糊"
  },
  {
    "year": 2009,
    "question": 34,
    "status": "错题"
  },
  {
    "year": 2009,
    "question": 37,
    "status": "错题"
  },
  {
    "year": 2009,
    "question": 39,
    "status": "错题"
  },
  {
    "year": 2009,
    "question": 41,
    "status": "错题",
    "note": "最短路径：局部贪心策略反例"
  },
  {
    "year": 2009,
    "question": 42,
    "status": "错题",
    "note": "双指针与倒数第 k 个结点；快慢指针走过目标位置，边界、初始化和输出",
    "code": true
  },
  {
    "year": 2009,
    "question": 44,
    "status": "错题",
    "note": "第44题需复盘"
  },
  {
    "year": 2009,
    "question": 46,
    "status": "错题",
    "note": "D 小问"
  },
  {
    "year": 2009,
    "question": 47,
    "status": "错题",
    "note": "第47题需复盘"
  },
  {
    "year": 2010,
    "question": 3,
    "status": "错题"
  },
  {
    "year": 2010,
    "question": 7,
    "status": "错题"
  },
  {
    "year": 2010,
    "question": 14,
    "status": "模糊",
    "note": "知识点模糊"
  },
  {
    "year": 2010,
    "question": 15,
    "status": "模糊",
    "note": "蒙对"
  },
  {
    "year": 2010,
    "question": 22,
    "status": "错题"
  },
  {
    "year": 2010,
    "question": 30,
    "status": "错题"
  },
  {
    "year": 2010,
    "question": 32,
    "status": "错题"
  },
  {
    "year": 2010,
    "question": 36,
    "status": "错题"
  },
  {
    "year": 2010,
    "question": 39,
    "status": "错题"
  },
  {
    "year": 2010,
    "question": 40,
    "status": "错题"
  },
  {
    "year": 2010,
    "question": 41,
    "status": "错题",
    "note": "第(2)问失败 ASL；最新口述为第二行"
  },
  {
    "year": 2010,
    "question": 42,
    "status": "错题",
    "note": "辅助数组代码边界",
    "code": true
  },
  {
    "year": 2010,
    "question": 43,
    "status": "错题",
    "note": "指令数量、MAR、转移范围、机器码"
  },
  {
    "year": 2010,
    "question": 44,
    "status": "复盘提示",
    "note": "此前记录程序 B 命中率有误；本次口述未列此题"
  },
  {
    "year": 2010,
    "question": 45,
    "status": "错题",
    "note": "整题"
  },
  {
    "year": 2010,
    "question": 46,
    "status": "复盘提示",
    "note": "此前记录缺计算过程；本次口述未列此题"
  },
  {
    "year": 2010,
    "question": 47,
    "status": "错题",
    "note": "第(2)问，传播时延"
  },
  {
    "year": 2011,
    "question": 1,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 4,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 6,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 7,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 10,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 15,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 20,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 22,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 24,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 26,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 27,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 33,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 34,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 36,
    "status": "错题"
  },
  {
    "year": 2011,
    "question": 42,
    "status": "代码必刷",
    "code": true
  },
  {
    "year": 2012,
    "question": 4,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 6,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 10,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 12,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 14,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 15,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 17,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 19,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 23,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 31,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 32,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 35,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 36,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 37,
    "status": "错题"
  },
  {
    "year": 2012,
    "question": 42,
    "status": "错题",
    "note": "两个链表共同后缀起点",
    "code": true
  },
  {
    "year": 2012,
    "question": 43,
    "status": "错题",
    "note": "MIPS、Cache、缺页、DMA、交叉存储"
  },
  {
    "year": 2012,
    "question": 44,
    "status": "错题",
    "note": "算术移位与流水线冒险"
  },
  {
    "year": 2012,
    "question": 45,
    "status": "错题",
    "note": "驻留集扫描与空闲页框队列"
  },
  {
    "year": 2012,
    "question": 46,
    "status": "错题",
    "note": "FCB、块号位数、最大文件大小"
  },
  {
    "year": 2012,
    "question": 47,
    "status": "错题",
    "note": "TCP 握手、以太网填充、ACK 与 TTL"
  },
  {
    "year": 2013,
    "question": 1,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 5,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 7,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 8,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 9,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 10,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 16,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 18,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 19,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 21,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 22,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 25,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 30,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 34,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 38,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 39,
    "status": "错题"
  },
  {
    "year": 2013,
    "question": 41,
    "status": "代码必刷",
    "code": true
  },
  {
    "year": 2014,
    "question": 2,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 3,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 8,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 15,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 18,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 19,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 22,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 23,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 24,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 25,
    "status": "待核对",
    "note": "历史错题记录，题号曾标待确认"
  },
  {
    "year": 2014,
    "question": 26,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 27,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 31,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 34,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 37,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 38,
    "status": "错题"
  },
  {
    "year": 2014,
    "question": 41,
    "status": "错题",
    "note": "二叉树带权路径长度，递归代码",
    "code": true
  },
  {
    "year": 2014,
    "question": 46,
    "status": "错题",
    "note": "连续分配访问次数与最大文件大小"
  },
  {
    "year": 2015,
    "question": 2,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 3,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 7,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 9,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 14,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 15,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 21,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 27,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 30,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 31,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 33,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 35,
    "status": "错题"
  },
  {
    "year": 2015,
    "question": 41,
    "status": "代码必刷",
    "code": true
  },
  {
    "year": 2016,
    "question": 1,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 8,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 11,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 16,
    "status": "模糊",
    "note": "选对但知识点不牢"
  },
  {
    "year": 2016,
    "question": 18,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 25,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 27,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 28,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 34,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 35,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 36,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 37,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 39,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 40,
    "status": "错题"
  },
  {
    "year": 2016,
    "question": 41,
    "status": "错题",
    "note": "(2)、(3)传输速率、(4)"
  },
  {
    "year": 2016,
    "question": 43,
    "status": "错题",
    "note": "代码题，曾估分8/15",
    "code": true
  },
  {
    "year": 2016,
    "question": 44,
    "status": "错题",
    "note": "(1)第二部分、(2)前两部分（小问位置待核对）"
  },
  {
    "year": 2016,
    "question": 45,
    "status": "错题",
    "note": "(2)"
  },
  {
    "year": 2016,
    "question": 46,
    "status": "错题",
    "note": "D、(2)（按原口述）"
  },
  {
    "year": 2016,
    "question": 47,
    "status": "错题",
    "note": "D、(2)第1部分、(4)（按原口述）"
  },
  {
    "year": 2017,
    "question": 3,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 4,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 13,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 15,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 18,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 19,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 21,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 24,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 26,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 30,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 34,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 35,
    "status": "错题"
  },
  {
    "year": 2017,
    "question": 41,
    "status": "错题",
    "note": "表达式树转中缀表达式",
    "code": true
  },
  {
    "year": 2017,
    "question": 43,
    "status": "错题",
    "note": "(4)、(5)"
  },
  {
    "year": 2017,
    "question": 44,
    "status": "错题",
    "note": "第44题需复盘"
  },
  {
    "year": 2017,
    "question": 47,
    "status": "错题",
    "note": "第47题需复盘，曾错捎带 ACK 与利用率"
  },
  {
    "year": 2018,
    "question": 17,
    "status": "错题"
  },
  {
    "year": 2018,
    "question": 23,
    "status": "错题"
  },
  {
    "year": 2018,
    "question": 27,
    "status": "错题"
  },
  {
    "year": 2018,
    "question": 28,
    "status": "错题"
  },
  {
    "year": 2018,
    "question": 37,
    "status": "错题"
  },
  {
    "year": 2018,
    "question": 39,
    "status": "错题"
  },
  {
    "year": 2018,
    "question": 41,
    "status": "代码必刷",
    "code": true
  },
  {
    "year": 2018,
    "question": 44,
    "status": "错题",
    "note": "(3)"
  },
  {
    "year": 2018,
    "question": 46,
    "status": "错题",
    "note": "小问未记录"
  },
  {
    "year": 2018,
    "question": 47,
    "status": "错题",
    "note": "小问未记录"
  },
  {
    "year": 2019,
    "question": 5,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 8,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 10,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 11,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 14,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 17,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 18,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 19,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 21,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 24,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 25,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 32,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 35,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 37,
    "status": "错题"
  },
  {
    "year": 2019,
    "question": 41,
    "status": "代码必刷",
    "code": true
  },
  {
    "year": 2019,
    "question": 43,
    "status": "错题",
    "note": "哲学家就餐，信号量与 P/V"
  },
  {
    "year": 2020,
    "question": 1,
    "status": "错题"
  },
  {
    "year": 2020,
    "question": 3,
    "status": "错题"
  },
  {
    "year": 2020,
    "question": 6,
    "status": "错题"
  },
  {
    "year": 2020,
    "question": 10,
    "status": "错题"
  },
  {
    "year": 2020,
    "question": 12,
    "status": "错题"
  },
  {
    "year": 2020,
    "question": 14,
    "status": "错题"
  },
  {
    "year": 2020,
    "question": 21,
    "status": "错题"
  },
  {
    "year": 2020,
    "question": 27,
    "status": "错题"
  },
  {
    "year": 2020,
    "question": 31,
    "status": "错题"
  },
  {
    "year": 2020,
    "question": 34,
    "status": "错题"
  },
  {
    "year": 2020,
    "question": 41,
    "status": "代码必刷",
    "code": true
  },
  {
    "year": 2021,
    "question": 9,
    "status": "错题"
  },
  {
    "year": 2021,
    "question": 11,
    "status": "错题"
  },
  {
    "year": 2021,
    "question": 13,
    "status": "错题"
  },
  {
    "year": 2021,
    "question": 15,
    "status": "错题"
  },
  {
    "year": 2021,
    "question": 22,
    "status": "错题"
  },
  {
    "year": 2021,
    "question": 29,
    "status": "错题"
  },
  {
    "year": 2021,
    "question": 32,
    "status": "错题"
  },
  {
    "year": 2021,
    "question": 35,
    "status": "错题"
  },
  {
    "year": 2021,
    "question": 40,
    "status": "错题"
  },
  {
    "year": 2021,
    "question": 41,
    "status": "代码必刷",
    "code": true
  },
  {
    "year": 2022,
    "question": 1,
    "status": "错题"
  },
  {
    "year": 2022,
    "question": 9,
    "status": "错题"
  },
  {
    "year": 2022,
    "question": 10,
    "status": "错题"
  },
  {
    "year": 2022,
    "question": 11,
    "status": "错题"
  },
  {
    "year": 2022,
    "question": 14,
    "status": "错题"
  },
  {
    "year": 2022,
    "question": 15,
    "status": "错题"
  },
  {
    "year": 2022,
    "question": 18,
    "status": "错题"
  },
  {
    "year": 2022,
    "question": 19,
    "status": "错题"
  },
  {
    "year": 2022,
    "question": 21,
    "status": "错题"
  },
  {
    "year": 2022,
    "question": 25,
    "status": "错题"
  },
  {
    "year": 2022,
    "question": 30,
    "status": "待核对",
    "note": "历史错题记录，题号曾标待确认"
  },
  {
    "year": 2022,
    "question": 41,
    "status": "错题",
    "note": "(1)、(2)",
    "code": true
  },
  {
    "year": 2022,
    "question": 42,
    "status": "错题",
    "note": "(1)、(2)"
  },
  {
    "year": 2022,
    "question": 43,
    "status": "错题",
    "note": "(1)、(2)、(4)、(5)"
  },
  {
    "year": 2022,
    "question": 44,
    "status": "错题",
    "note": "(1)、(2)、(3)"
  },
  {
    "year": 2022,
    "question": 45,
    "status": "错题",
    "note": "(3)"
  },
  {
    "year": 2022,
    "question": 46,
    "status": "错题",
    "note": "信号量定义、T1、T2；根据此前逐问估分"
  },
  {
    "year": 2023,
    "question": 3,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 4,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 6,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 7,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 8,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 16,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 21,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 25,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 26,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 28,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 31,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 33,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 34,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 35,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 38,
    "status": "错题"
  },
  {
    "year": 2023,
    "question": 41,
    "status": "代码必刷",
    "code": true
  },
  {
    "year": 2023,
    "question": 43,
    "status": "错题",
    "note": "部分失分（约一半）"
  },
  {
    "year": 2023,
    "question": 44,
    "status": "错题",
    "note": "第44题需复盘"
  },
  {
    "year": 2023,
    "question": 45,
    "status": "错题",
    "note": "部分失分，小问未记录"
  },
  {
    "year": 2023,
    "question": 47,
    "status": "错题",
    "note": "部分失分，小问未记录"
  },
  {
    "year": 2024,
    "question": 4,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 6,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 10,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 18,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 20,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 22,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 24,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 25,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 30,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 32,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 36,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 38,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 40,
    "status": "错题"
  },
  {
    "year": 2024,
    "question": 41,
    "status": "错题",
    "note": "整题，代码必刷",
    "code": true
  },
  {
    "year": 2024,
    "question": 42,
    "status": "错题",
    "note": "(3)"
  },
  {
    "year": 2024,
    "question": 43,
    "status": "错题",
    "note": "(2)、(4)、(5)"
  },
  {
    "year": 2024,
    "question": 44,
    "status": "错题",
    "note": "(1)、(2)、(3)"
  },
  {
    "year": 2024,
    "question": 45,
    "status": "错题",
    "note": "按整题复盘"
  },
  {
    "year": 2024,
    "question": 47,
    "status": "错题",
    "note": "第47题需复盘"
  },
  {
    "year": 2025,
    "question": 1,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 4,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 8,
    "status": "模糊",
    "note": "蒙对"
  },
  {
    "year": 2025,
    "question": 10,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 12,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 17,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 19,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 27,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 32,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 33,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 34,
    "status": "模糊",
    "note": "蒙对"
  },
  {
    "year": 2025,
    "question": 35,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 36,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 38,
    "status": "错题"
  },
  {
    "year": 2025,
    "question": 41,
    "status": "代码必刷",
    "code": true
  },
  {
    "year": 2025,
    "question": 42,
    "status": "错题",
    "note": "AOE 网络，5分"
  },
  {
    "year": 2025,
    "question": 43,
    "status": "错题",
    "note": "第(1)问后半、(3)、(4)；Cache 与虚存"
  },
  {
    "year": 2025,
    "question": 44,
    "status": "错题",
    "note": "触发器，重点复盘前两问"
  },
  {
    "year": 2025,
    "question": 45,
    "status": "错题",
    "note": "信号量；誊写漏 signal(water)"
  },
  {
    "year": 2025,
    "question": 46,
    "status": "错题",
    "note": "虚拟地址空间、进程相关，4分"
  },
  {
    "year": 2025,
    "question": 47,
    "status": "错题",
    "note": "网络综合，子网地址与区号字段部分正确"
  }
];
export const review408ByKey = Object.fromEntries(review408Entries.map(item => [`${item.year}-${item.question}`, item]));
export const review408TopicOverrides: Record<string,string> = {
  "2009-41": "最短路径",
  "2010-42": "数组循环移动",
  "2011-42": "有序序列与二分查找",
  "2013-41": "数组主元素",
  "2015-7": "折半查找",
  "2016-43": "划分与快速选择",
  "2018-41": "数组与散列标记",
  "2020-41": "有序数组与多指针",
  "2021-41": "图的遍历与度",
  "2022-41": "二叉树的概念与存储",
  "2022-42": "堆排序与 Top K",
  "2023-41": "图的遍历",
  "2023-42": "外部排序",
  "2024-42": "散列查找",
  "2025-33": "三种交换方式",
  "2025-41": "数组与后缀最值"
};
export const review408OptionFixes: Record<string,string[]> = {
  "2014-37": [
    "000",
    "101",
    "110",
    "111"
  ],
  "2015-7": [
    "500, 200, 450, 180",
    "500, 450, 200, 180",
    "180, 500, 200, 450",
    "180, 200, 500, 450"
  ],
  "2016-18": [
    "30、30",
    "30、32",
    "32、30",
    "32、32"
  ],
  "2019-17": [
    "仅 I、II",
    "仅 I、II、III",
    "仅 II、III、IV",
    "仅 I、III、IV"
  ],
  "2020-34": [
    "可以确保数据分组传输顺序",
    "需要为每条虚电路预分配带宽",
    "建立虚电路时需要进行路由选择",
    "依据虚电路号（VCID）进行数据分组转发"
  ],
  "2023-6": [
    "仅 I",
    "仅 III",
    "仅 I 和 II",
    "I、II、III"
  ],
  "2023-8": [
    "9",
    "10",
    "30",
    "300"
  ],
  "2023-33": [
    "80.02ms",
    "80.08ms",
    "80.09ms",
    "80.10ms"
  ],
  "2025-8": [
    "7",
    "8",
    "9",
    "10"
  ],
  "2025-12": [
    "2¹⁵ − 1",
    "2¹⁵ + 1",
    "2³² − 2¹⁵ − 1",
    "2³² − 2¹⁵ + 1"
  ],
  "2025-33": [
    "Tcs > Tms > Tps",
    "Tms > Tps > Tcs",
    "Tms > Tcs > Tps",
    "Tps > Tms > Tcs"
  ],
  "2025-35": [
    "0.512ms",
    "0.5632ms",
    "52.3776ms",
    "104.8064ms"
  ]
};
// Verified against WeatherCore/408 exam archive text, 2016 Q1 (the existing text bank omits this table).
export const review408StemSupplements: Record<string,string> = {'2016-1': '原题表格（地址 / 元素 / 链接地址）\n1000H / a / 1010H\n1004H / b / 100CH\n1008H / c / 1000H\n100CH / d / NULL\n1010H / e / 1004H\n1014H / 空 / 空'};
