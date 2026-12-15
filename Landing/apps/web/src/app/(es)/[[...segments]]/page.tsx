import { metadataFor, paramsFor, renderRoute, type Props } from '@/model/route';

export const dynamicParams = false;
export const generateStaticParams = () => paramsFor('es');
export const generateMetadata = (props: Props) => metadataFor('es', props);

export default function Page(props: Props) {
  return renderRoute('es', props);
}
