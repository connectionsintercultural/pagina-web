import { metadataFor, paramsFor, renderRoute, type Props } from '@/model/route';

export const dynamicParams = false;
export const generateStaticParams = () => paramsFor('en');
export const generateMetadata = (props: Props) => metadataFor('en', props);

export default function Page(props: Props) {
  return renderRoute('en', props);
}
