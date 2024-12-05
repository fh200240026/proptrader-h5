export function getMockResponse() {
  return {
    code: '0000',
    msg: 'SUCCESS',
    pageCount: 1,
    dataCount: 2,
    data: [
      {
        faqType: 'Rules',
        list: [
          {
            question: 'Step1-FTMO Challenge',
            answer:
              'The FTMO Challenge is designed to educate traders and help them master effective trading habits.'
          },
          {
            question: 'Step2-Verification',
            answer:
              'The verification stage confirms the skills traders showcased during the FTMO Challenge.'
          },
          {
            question: 'Step3-FTMO Account',
            answer:
              'By successfully completing both phases, traders demonstrate their mastery of trading.'
          }
        ]
      },
      {
        faqType: 'Trading Questions',
        list: [
          {
            question: 'Can I trade news?',
            answer: 'Yes, you can trade during news releases with our Pro account type.'
          },
          {
            question: 'Do I have to close my positions overnight?',
            answer: 'With VBS Pro account type, you can hold trades overnight and over the weekend.'
          }
        ]
      }
    ]
  }
}
