'use client';
import Image from 'next/image';
import {Breadcrumb} from '@/components/ui/breadcrumb';
import NotFoundImage from '@/assets/images/404.png';
import {Button} from '@/components/ui/button';
import { useRouter } from 'next/navigation';
const NotFoundComponent = () => {
  const router = useRouter();
  return (
    <>
      <Breadcrumb title={'404'} />
        <div >
          <div className='image-404'>
            <Image src={NotFoundImage} className='img-fluid' alt='error page' height={483.52} width={392.61} />
          </div>
        </div>
        <div >
          <div className='contain-404'>
            <h3 className='text-content'> The page you are looking for could not be found. The link to this address may be outdated or we may have moved the since you last bookmarked it. </h3>
            <Button id='back_button' className='btn-md text-white theme-bg-color mt-4 mx-auto'  title={"Back home"} onClick={()=>router.back()} />
          </div>
        </div>
    </>
  );
};

export default NotFoundComponent;
