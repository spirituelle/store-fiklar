

import React, { useContext, useState } from 'react';
// import { RiEditFill, RiEditLine } from 'react-icons/ri';
import Loader from '@/layout/Loader';
// import request from '@/Utils/AxiosUtils';
// import { QuestionAnswerAPI } from '@/Utils/AxiosUtils/API';
import { useQuery } from '@tanstack/react-query';
// import AccountContext from '@/Helper/AccountContext';
// import QuestionAnswerModal from './AllModal/QuestionAnswerModal';
// import useUpdate from '@/Utils/Hooks/useUpdate';
// import I18NextContext from '@/Helper/I18NextContext';
// import { useTranslation } from '@/app/i18n/client';
// import LikeDisLike from './LikeDisLike';
import NoDataFound from '@/components/common/not-found-data';
import { Pen } from 'lucide-react';
import { productsApi } from '@/lib/api/products';
import { Product } from '@/lib/types';

const QnATab = ({product} : {product: Product}) => {
//   const { accountData } = useContext(AccountContext);
  const [modal, setModal] = useState('');
  const [editData, setEditData] = useState("");
//   const { i18Lang } = useContext(I18NextContext);
//   const { t } = useTranslation(i18Lang, 'common');
  const { data, isLoading, refetch } = useQuery({
          queryKey: ["quetion-answer"],
      queryFn: () => productsApi.getQandA({product_id: product.id}),
      // initialData: initialProduct,
      // staleTime:  0
      
      select: (res) => res.data
  });

  const onEditClick = (data: string) => {
    setEditData(data);
    setModal('qna');
  };
//   const { mutate: updateQnA, isLoading: updateLoader } = useUpdate(QuestionAnswerAPI, editData?.id, false, 'Question Update Successfully', (resData) => {
//     if (resData?.status == 200 || resData?.status == 201) {
//       refetch();
//       setModal('');
//     }
//   });
  if (isLoading) return <Loader />;
  return (
    <>
      <div className='post-question-box'>
        <h4>
          {/* {t('HaveDoubtsRegardingThisProduct')} ?
          <a
            onClick={() => {
              setEditData('Add');
              setModal('qna');
            }}>
            {t('PostYourQuestion')}
          </a> */}
        </h4>
      </div>
      <div className='question-answer'>
        <ul>
          { data?.length && data?.length > 0
            ? data?.map((qna, i) => (
              <li key={i}>
                <div className='question-box'>
                  <h5>Q{i + 1}</h5>
                  <h6 className='font-weight-bold que'>{qna?.question}</h6>
                </div>
                <div className='answer-box'>
                  <h5>A{i + 1}</h5>
                  <p className='ans'>{qna?.answer ? qna?.answer : "Replysoon"} </p>
                </div>
                <ul className='link-dislike-box'>
                  {/* {qna?.consumer_id == accountData?.id && !qna?.answer ? (
                    <li>
                      <a onClick={() => onEditClick(qna)}>
                        <span>
                          <Pen />
                        </span>
                      </a>
                    </li>
                  ) : null} */}
                  {/* <LikeDisLike qna={qna} refetch={refetch} /> */}
                </ul>
              </li>
            ))
            :
            <NoDataFound
              data={{
                customClass: 'no-data-added',
                title: "NoQuestionPostedYet",
                description: 'ThereAreCurrentlyNoQuestionForThisProduct',
              }}
            />
          }
        </ul>

        {/* <QuestionAnswerModal modal={modal} setModal={setModal} productState={productState} update={{ editData: editData, updateQnA: updateQnA, updateLoader: updateLoader }} refetch={refetch} /> */}
      </div>
    </>
  );
};

export default QnATab;
