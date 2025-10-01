import { Rating } from 'react-simple-star-rating'

type RateProps = {
  rate: {
    rate: number;
    count: number;
  };
};

export default function Rate({rate}:RateProps) {
      
    return (
        <div className="mt-3 flex items-center gap-2">
            <Rating
                initialValue={rate.rate}
                readonly
                size={20}
                allowFraction
                className="flex"
                SVGstyle={{ display: "inline" }}
            />
            <span>({rate.count} reviews)</span>
        </div>
    )
}